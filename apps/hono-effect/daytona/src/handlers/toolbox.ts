import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/user-home-dir',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/work-dir',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/files',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recursive: Schema.optionalKey(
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
          path: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/download',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-download',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DownloadFilesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/find',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, pattern: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/folder',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, mode: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/info',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/move',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: Schema.String, destination: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/permissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          owner: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/replace',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReplaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/search',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, pattern: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(UploadFileDeprecatedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(UploadFileSchema)),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/add',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GitAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/branches',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/branches',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GitBranchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/git/branches',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GitDeleteBranchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/clone',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GitCloneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/commit',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GitCommitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/history',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/pull',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GitRepoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/push',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GitRepoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/checkout',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GitCheckoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/execute',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/exec',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SessionExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          sessionId: Schema.String,
          commandId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          sessionId: Schema.String,
          commandId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          follow: Schema.optionalKey(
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PtyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId/resize',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PtyResizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/completions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LspCompletionParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-close',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LspDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-open',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LspDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/document-symbols',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          languageId: Schema.String,
          pathToProject: Schema.String,
          uri: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/start',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LspServerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/stop',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LspServerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/workspace-symbols',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          languageId: Schema.String,
          pathToProject: Schema.String,
          query: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/start',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/stop',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/restart',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/errors',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/position',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/move',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MouseMoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/click',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MouseClickRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/drag',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MouseDragRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/scroll',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MouseScrollRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KeyboardTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KeyboardPressRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/hotkey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KeyboardHotkeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          show_cursor: Schema.optionalKey(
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          show_cursor: Schema.optionalKey(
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
          height: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          width: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          y: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          x: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/compressed',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scale: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          quality: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          format: Schema.optionalKey(Schema.String),
          show_cursor: Schema.optionalKey(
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region/compressed',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scale: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          quality: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          format: Schema.optionalKey(Schema.String),
          show_cursor: Schema.optionalKey(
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
          height: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          width: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          y: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          x: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/info',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/windows',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
