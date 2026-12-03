import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/user-home-dir',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/work-dir',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/files',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        recursive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        path: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/download',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-download',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', DownloadFilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/find',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String(), pattern: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/folder',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String(), mode: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/info',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/move',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator('query', Type.Object({ source: Type.String(), destination: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/permissions',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        owner: Type.Optional(Type.String()),
        group: Type.Optional(Type.String()),
        mode: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/replace',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', ReplaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/search',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String(), pattern: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/upload',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('form', UploadFileDeprecatedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-upload',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('form', Type.Array(UploadFileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/add',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', GitAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/branches',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/branches',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', GitBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/git/branches',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', GitDeleteBranchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/clone',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', GitCloneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/commit',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', GitCommitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/history',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/pull',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', GitRepoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/push',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', GitRepoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/checkout',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', GitCheckoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/status',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/execute',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', ExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', CreateSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    tbValidator('param', Type.Object({ sandboxId: Type.String(), sessionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    tbValidator('param', Type.Object({ sandboxId: Type.String(), sessionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/exec',
    tbValidator('param', Type.Object({ sandboxId: Type.String(), sessionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', SessionExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId',
    tbValidator(
      'param',
      Type.Object({ sandboxId: Type.String(), sessionId: Type.String(), commandId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId/logs',
    tbValidator(
      'param',
      Type.Object({ sandboxId: Type.String(), sessionId: Type.String(), commandId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        follow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', PtyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    tbValidator('param', Type.Object({ sandboxId: Type.String(), sessionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    tbValidator('param', Type.Object({ sandboxId: Type.String(), sessionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId/resize',
    tbValidator('param', Type.Object({ sandboxId: Type.String(), sessionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', PtyResizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/completions',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', LspCompletionParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-close',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', LspDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-open',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', LspDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/document-symbols',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ languageId: Type.String(), pathToProject: Type.String(), uri: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/start',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', LspServerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/stop',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', LspServerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/workspace-symbols',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        languageId: Type.String(),
        pathToProject: Type.String(),
        query: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/start',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/stop',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/status',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/status',
    tbValidator('param', Type.Object({ processName: Type.String(), sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/restart',
    tbValidator('param', Type.Object({ processName: Type.String(), sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/logs',
    tbValidator('param', Type.Object({ processName: Type.String(), sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/errors',
    tbValidator('param', Type.Object({ processName: Type.String(), sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/position',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/move',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', MouseMoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/click',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', MouseClickRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/drag',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', MouseDragRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/scroll',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', MouseScrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/type',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', KeyboardTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/key',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', KeyboardPressRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/hotkey',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', KeyboardHotkeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        show_cursor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        show_cursor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        height: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        width: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        y: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        x: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/compressed',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        scale: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        quality: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        format: Type.Optional(Type.String()),
        show_cursor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region/compressed',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        scale: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        quality: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        format: Type.Optional(Type.String()),
        show_cursor: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        height: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        width: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        y: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        x: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/info',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/windows',
    tbValidator('param', Type.Object({ sandboxId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
