import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DownloadFilesSchema,
  ReplaceRequestSchema,
  UploadFileSchema,
  GitAddRequestSchema,
  GitBranchRequestSchema,
  GitDeleteBranchRequestSchema,
  GitCloneRequestSchema,
  GitCommitRequestSchema,
  GitRepoRequestSchema,
  GitCheckoutRequestSchema,
  ExecuteRequestSchema,
  CreateSessionRequestSchema,
  SessionExecuteRequestSchema,
  PtyCreateRequestSchema,
  PtyResizeRequestSchema,
  LspCompletionParamsSchema,
  LspDocumentRequestSchema,
  LspServerRequestSchema,
  MouseMoveRequestSchema,
  MouseClickRequestSchema,
  MouseDragRequestSchema,
  MouseScrollRequestSchema,
  KeyboardTypeRequestSchema,
  KeyboardPressRequestSchema,
  KeyboardHotkeyRequestSchema,
  UploadFileDeprecatedRequestSchema,
} from '../components'

export const toolboxHandler = new Hono()
  .get(
    '/toolbox/:sandboxId/toolbox/project-dir',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/user-home-dir',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/work-dir',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ 'path?': 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/files',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator(
      'query',
      type({
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        path: 'string',
      }),
    ),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/download',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-download',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', DownloadFilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/find',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ path: 'string', pattern: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/folder',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ path: 'string', mode: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/info',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/move',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ source: 'string', destination: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/permissions',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator(
      'query',
      type({ path: 'string', 'owner?': 'string', 'group?': 'string', 'mode?': 'string' }),
    ),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/replace',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', ReplaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/search',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ path: 'string', pattern: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/upload',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('form', UploadFileDeprecatedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-upload',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(UploadFileSchema).array(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/add',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', GitAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/branches',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/branches',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', GitBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/git/branches',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', GitDeleteBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/clone',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', GitCloneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/commit',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', GitCommitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/history',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/pull',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', GitRepoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/push',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', GitRepoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/checkout',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', GitCheckoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/status',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ path: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/execute',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', ExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', CreateSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    sValidator('param', type({ sandboxId: 'string', sessionId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    sValidator('param', type({ sandboxId: 'string', sessionId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/exec',
    sValidator('param', type({ sandboxId: 'string', sessionId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', SessionExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId',
    sValidator('param', type({ sandboxId: 'string', sessionId: 'string', commandId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId/logs',
    sValidator('param', type({ sandboxId: 'string', sessionId: 'string', commandId: 'string' })),
    sValidator(
      'query',
      type({
        'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', PtyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    sValidator('param', type({ sandboxId: 'string', sessionId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    sValidator('param', type({ sandboxId: 'string', sessionId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId/resize',
    sValidator('param', type({ sandboxId: 'string', sessionId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', PtyResizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/completions',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', LspCompletionParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-close',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', LspDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-open',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', LspDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/document-symbols',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ languageId: 'string', pathToProject: 'string', uri: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/start',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', LspServerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/stop',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', LspServerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/workspace-symbols',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('query', type({ languageId: 'string', pathToProject: 'string', query: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/start',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/stop',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/status',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/status',
    sValidator('param', type({ processName: 'string', sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/restart',
    sValidator('param', type({ processName: 'string', sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/logs',
    sValidator('param', type({ processName: 'string', sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/errors',
    sValidator('param', type({ processName: 'string', sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/position',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/move',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', MouseMoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/click',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', MouseClickRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/drag',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', MouseDragRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/scroll',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', MouseScrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/type',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', KeyboardTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/key',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', KeyboardPressRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/hotkey',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    sValidator('json', KeyboardHotkeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator(
      'query',
      type({
        'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator(
      'query',
      type({
        'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        height: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        width: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        y: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        x: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/compressed',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator(
      'query',
      type({
        'scale?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quality?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?': 'string',
        'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region/compressed',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator(
      'query',
      type({
        'scale?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quality?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?': 'string',
        'show_cursor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        height: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        width: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        y: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        x: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/info',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/windows',
    sValidator('param', type({ sandboxId: 'string' })),
    sValidator('header', type({ 'x-daytona-organization-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
