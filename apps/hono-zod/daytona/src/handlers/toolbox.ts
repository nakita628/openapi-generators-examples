import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/user-home-dir',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/work-dir',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ path: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/files',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ recursive: z.stringbool().exactOptional(), path: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/download',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-download',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', DownloadFilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/find',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ path: z.string(), pattern: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/folder',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ path: z.string(), mode: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/info',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/move',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ source: z.string(), destination: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/permissions',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator(
      'query',
      z.object({
        path: z.string(),
        owner: z.string().exactOptional(),
        group: z.string().exactOptional(),
        mode: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/replace',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', ReplaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/search',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ path: z.string(), pattern: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/upload',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('form', UploadFileDeprecatedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-upload',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(UploadFileSchema),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/add',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', GitAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/branches',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/branches',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', GitBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/git/branches',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', GitDeleteBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/clone',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', GitCloneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/commit',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', GitCommitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/history',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/pull',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', GitRepoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/push',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', GitRepoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/checkout',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', GitCheckoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/status',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/execute',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', ExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', CreateSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    sValidator('param', z.object({ sandboxId: z.string(), sessionId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    sValidator('param', z.object({ sandboxId: z.string(), sessionId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/exec',
    sValidator('param', z.object({ sandboxId: z.string(), sessionId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', SessionExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId',
    sValidator(
      'param',
      z.object({ sandboxId: z.string(), sessionId: z.string(), commandId: z.string() }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId/logs',
    sValidator(
      'param',
      z.object({ sandboxId: z.string(), sessionId: z.string(), commandId: z.string() }),
    ),
    sValidator('query', z.object({ follow: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', PtyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    sValidator('param', z.object({ sandboxId: z.string(), sessionId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    sValidator('param', z.object({ sandboxId: z.string(), sessionId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId/resize',
    sValidator('param', z.object({ sandboxId: z.string(), sessionId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', PtyResizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/completions',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', LspCompletionParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-close',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', LspDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-open',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', LspDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/document-symbols',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator(
      'query',
      z.object({ languageId: z.string(), pathToProject: z.string(), uri: z.string() }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/start',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', LspServerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/stop',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', LspServerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/workspace-symbols',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator(
      'query',
      z.object({ languageId: z.string(), pathToProject: z.string(), query: z.string() }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/start',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/stop',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/status',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/status',
    sValidator('param', z.object({ processName: z.string(), sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/restart',
    sValidator('param', z.object({ processName: z.string(), sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/logs',
    sValidator('param', z.object({ processName: z.string(), sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/errors',
    sValidator('param', z.object({ processName: z.string(), sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/position',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/move',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', MouseMoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/click',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', MouseClickRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/drag',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', MouseDragRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/scroll',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', MouseScrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/type',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', KeyboardTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/key',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', KeyboardPressRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/hotkey',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    sValidator('json', KeyboardHotkeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('query', z.object({ show_cursor: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator(
      'query',
      z.object({
        show_cursor: z.stringbool().exactOptional(),
        height: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        width: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        y: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        x: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/compressed',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator(
      'query',
      z.object({
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
        show_cursor: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region/compressed',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator(
      'query',
      z.object({
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
        show_cursor: z.stringbool().exactOptional(),
        height: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        width: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        y: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        x: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/info',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/windows',
    sValidator('param', z.object({ sandboxId: z.string() })),
    sValidator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
