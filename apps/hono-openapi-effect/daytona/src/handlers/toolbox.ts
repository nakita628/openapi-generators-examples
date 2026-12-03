import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ProjectDirResponseSchema,
  UserHomeDirResponseSchema,
  WorkDirResponseSchema,
  FileInfoSchema,
  DownloadFilesSchema,
  MatchSchema,
  ReplaceRequestSchema,
  ReplaceResultSchema,
  SearchFilesResponseSchema,
  UploadFileSchema,
  GitAddRequestSchema,
  ListBranchResponseSchema,
  GitBranchRequestSchema,
  GitDeleteBranchRequestSchema,
  GitCloneRequestSchema,
  GitCommitRequestSchema,
  GitCommitResponseSchema,
  GitCommitInfoSchema,
  GitRepoRequestSchema,
  GitCheckoutRequestSchema,
  GitStatusSchema,
  ExecuteRequestSchema,
  ExecuteResponseSchema,
  CommandSchema,
  SessionSchema,
  CreateSessionRequestSchema,
  SessionExecuteRequestSchema,
  SessionExecuteResponseSchema,
  PtySessionInfoSchema,
  PtyListResponseSchema,
  PtyCreateRequestSchema,
  PtyCreateResponseSchema,
  PtyResizeRequestSchema,
  LspCompletionParamsSchema,
  CompletionListSchema,
  LspDocumentRequestSchema,
  LspSymbolSchema,
  LspServerRequestSchema,
  ComputerUseStartResponseSchema,
  ComputerUseStopResponseSchema,
  ComputerUseStatusResponseSchema,
  ProcessStatusResponseSchema,
  ProcessRestartResponseSchema,
  ProcessLogsResponseSchema,
  ProcessErrorsResponseSchema,
  MousePositionSchema,
  MouseMoveRequestSchema,
  MouseMoveResponseSchema,
  MouseClickRequestSchema,
  MouseClickResponseSchema,
  MouseDragRequestSchema,
  MouseDragResponseSchema,
  MouseScrollRequestSchema,
  MouseScrollResponseSchema,
  KeyboardTypeRequestSchema,
  KeyboardPressRequestSchema,
  KeyboardHotkeyRequestSchema,
  ScreenshotResponseSchema,
  RegionScreenshotResponseSchema,
  CompressedScreenshotResponseSchema,
  DisplayInfoResponseSchema,
  WindowsResponseSchema,
  UploadFileDeprecatedRequestSchema,
} from '../components'

export const toolboxHandler = new Hono()
  .get(
    '/toolbox/:sandboxId/toolbox/project-dir',
    describeRoute({
      deprecated: true,
      operationId: 'getProjectDir_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectDirResponseSchema)),
            },
          },
          description: 'Project directory retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get sandbox project dir',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/user-home-dir',
    describeRoute({
      deprecated: true,
      operationId: 'getUserHomeDir_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserHomeDirResponseSchema)),
            },
          },
          description: 'User home directory retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get sandbox user home dir',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/work-dir',
    describeRoute({
      deprecated: true,
      operationId: 'getWorkDir_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkDirResponseSchema)),
            },
          },
          description: 'Work-dir retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get sandbox work-dir',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files',
    describeRoute({
      deprecated: true,
      operationId: 'listFiles_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileInfoSchema))),
            },
          },
          description: 'Files listed successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] List files',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/files',
    describeRoute({
      deprecated: true,
      description: 'Delete file inside sandbox',
      operationId: 'deleteFile_deprecated',
      responses: { '200': { description: 'File deleted successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Delete file',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/download',
    describeRoute({
      deprecated: true,
      description: 'Download file from sandbox',
      operationId: 'downloadFile_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'File downloaded successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Download file',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-download',
    describeRoute({
      deprecated: true,
      description: 'Streams back a multipart/form-data bundle of the requested paths',
      operationId: 'downloadFiles_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'A multipart/form-data response with each file as a part',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Download multiple files',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DownloadFilesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/find',
    describeRoute({
      deprecated: true,
      description: 'Search for text/pattern inside sandbox files',
      operationId: 'findInFiles_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MatchSchema))),
            },
          },
          description: 'Search completed successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Search for text/pattern in files',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, pattern: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/folder',
    describeRoute({
      deprecated: true,
      description: 'Create folder inside sandbox',
      operationId: 'createFolder_deprecated',
      responses: { '200': { description: 'Folder created successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Create folder',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, mode: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/info',
    describeRoute({
      deprecated: true,
      description: 'Get file info inside sandbox',
      operationId: 'getFileInfo_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileInfoSchema)) },
          },
          description: 'File info retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get file info',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/move',
    describeRoute({
      deprecated: true,
      description: 'Move file inside sandbox',
      operationId: 'moveFile_deprecated',
      responses: { '200': { description: 'File moved successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Move file',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: Schema.String, destination: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/permissions',
    describeRoute({
      deprecated: true,
      description: 'Set file owner/group/permissions inside sandbox',
      operationId: 'setFilePermissions_deprecated',
      responses: { '200': { description: 'File permissions updated successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Set file permissions',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/replace',
    describeRoute({
      deprecated: true,
      description: 'Replace text/pattern in multiple files inside sandbox',
      operationId: 'replaceInFiles_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ReplaceResultSchema))),
            },
          },
          description: 'Text replaced successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Replace in files',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReplaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/search',
    describeRoute({
      deprecated: true,
      description: 'Search for files inside sandbox',
      operationId: 'searchFiles_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchFilesResponseSchema)),
            },
          },
          description: 'Search completed successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Search files',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, pattern: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/upload',
    describeRoute({
      deprecated: true,
      description: 'Upload file inside sandbox',
      operationId: 'uploadFile_deprecated',
      responses: { '200': { description: 'File uploaded successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Upload file',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(UploadFileDeprecatedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-upload',
    describeRoute({
      deprecated: true,
      description: 'Upload multiple files inside sandbox',
      operationId: 'uploadFiles_deprecated',
      responses: { '200': { description: 'Files uploaded successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Upload multiple files',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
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
    describeRoute({
      deprecated: true,
      description: 'Add files to git commit',
      operationId: 'gitAddFiles_deprecated',
      responses: { '200': { description: 'Files added to git successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Add files',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GitAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/branches',
    describeRoute({
      deprecated: true,
      description: 'Get branch list from git repository',
      operationId: 'gitListBranches_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListBranchResponseSchema)),
            },
          },
          description: 'Branch list retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get branch list',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/branches',
    describeRoute({
      deprecated: true,
      description: 'Create branch on git repository',
      operationId: 'gitCreateBranch_deprecated',
      responses: { '200': { description: 'Branch created successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Create branch',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GitBranchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/git/branches',
    describeRoute({
      deprecated: true,
      description: 'Delete branch on git repository',
      operationId: 'gitDeleteBranch_deprecated',
      responses: { '200': { description: 'Branch deleted successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Delete branch',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GitDeleteBranchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/clone',
    describeRoute({
      deprecated: true,
      description: 'Clone git repository',
      operationId: 'gitCloneRepository_deprecated',
      responses: { '200': { description: 'Repository cloned successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Clone repository',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GitCloneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/commit',
    describeRoute({
      deprecated: true,
      description: 'Commit changes to git repository',
      operationId: 'gitCommitChanges_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GitCommitResponseSchema)),
            },
          },
          description: 'Changes committed successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Commit changes',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GitCommitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/history',
    describeRoute({
      deprecated: true,
      description: 'Get commit history from git repository',
      operationId: 'gitGetHistory_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GitCommitInfoSchema))),
            },
          },
          description: 'Commit history retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get commit history',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/pull',
    describeRoute({
      deprecated: true,
      description: 'Pull changes from remote',
      operationId: 'gitPullChanges_deprecated',
      responses: { '200': { description: 'Changes pulled successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Pull changes',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GitRepoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/push',
    describeRoute({
      deprecated: true,
      description: 'Push changes to remote',
      operationId: 'gitPushChanges_deprecated',
      responses: { '200': { description: 'Changes pushed successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Push changes',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GitRepoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/checkout',
    describeRoute({
      deprecated: true,
      description: 'Checkout branch or commit in git repository',
      operationId: 'gitCheckoutBranch_deprecated',
      responses: { '200': { description: 'Branch checked out successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Checkout branch',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GitCheckoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/status',
    describeRoute({
      deprecated: true,
      description: 'Get status from git repository',
      operationId: 'gitGetStatus_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GitStatusSchema)) },
          },
          description: 'Git status retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get git status',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/execute',
    describeRoute({
      deprecated: true,
      description: 'Execute command synchronously inside sandbox',
      operationId: 'executeCommand_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExecuteResponseSchema)),
            },
          },
          description: 'Command executed successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Execute command',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session',
    describeRoute({
      deprecated: true,
      description: 'List all active sessions in the sandbox',
      operationId: 'listSessions_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SessionSchema))),
            },
          },
          description: 'Sessions retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] List sessions',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session',
    describeRoute({
      deprecated: true,
      description: 'Create a new session in the sandbox',
      operationId: 'createSession_deprecated',
      responses: { '200': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Create session',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    describeRoute({
      deprecated: true,
      description: 'Get session by ID',
      operationId: 'getSession_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
          description: 'Session retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get session',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    describeRoute({
      deprecated: true,
      description: 'Delete a specific session',
      operationId: 'deleteSession_deprecated',
      responses: { '200': { description: 'Session deleted successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Delete session',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/exec',
    describeRoute({
      deprecated: true,
      description: 'Execute a command in a specific session',
      operationId: 'executeSessionCommand_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SessionExecuteResponseSchema)),
            },
          },
          description: 'Command executed successfully',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SessionExecuteResponseSchema)),
            },
          },
          description: 'Command accepted and is being processed',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Execute command in session',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SessionExecuteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId',
    describeRoute({
      deprecated: true,
      description: 'Get session command by ID',
      operationId: 'getSessionCommand_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CommandSchema)) },
          },
          description: 'Session command retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get session command',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          sessionId: Schema.String,
          commandId: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId/logs',
    describeRoute({
      deprecated: true,
      description: 'Get logs for a specific command in a session',
      operationId: 'getSessionCommandLogs_deprecated',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Command log stream marked with stdout and stderr prefixes',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get command logs',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String,
          sessionId: Schema.String,
          commandId: Schema.String,
        }),
      ),
    ),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty',
    describeRoute({
      deprecated: true,
      description: 'List all active PTY sessions in the sandbox',
      operationId: 'listPTYSessions_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PtyListResponseSchema)),
            },
          },
          description: 'PTY sessions retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] List PTY sessions',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty',
    describeRoute({
      deprecated: true,
      description: 'Create a new PTY session in the sandbox',
      operationId: 'createPTYSession_deprecated',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PtyCreateResponseSchema)),
            },
          },
          description: 'PTY session created successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Create PTY session',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PtyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    describeRoute({
      deprecated: true,
      description: 'Get PTY session information by ID',
      operationId: 'getPTYSession_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PtySessionInfoSchema)),
            },
          },
          description: 'PTY session retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get PTY session',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    describeRoute({
      deprecated: true,
      description: 'Delete a PTY session and terminate the associated process',
      operationId: 'deletePTYSession_deprecated',
      responses: { '200': { description: 'PTY session deleted successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Delete PTY session',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId/resize',
    describeRoute({
      deprecated: true,
      description: 'Resize a PTY session',
      operationId: 'resizePTYSession_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PtySessionInfoSchema)),
            },
          },
          description: 'PTY session resized successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Resize PTY session',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PtyResizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/completions',
    describeRoute({
      deprecated: true,
      description:
        'The Completion request is sent from the client to the server to compute completion items at a given cursor position.',
      operationId: 'LspCompletions_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompletionListSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get Lsp Completions',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LspCompletionParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-close',
    describeRoute({
      deprecated: true,
      description:
        'The document close notification is sent from the client to the server when the document got closed in the client.',
      operationId: 'LspDidClose_deprecated',
      responses: { '200': { description: 'OK' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Call Lsp DidClose',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LspDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-open',
    describeRoute({
      deprecated: true,
      description:
        'The document open notification is sent from the client to the server to signal newly opened text documents.',
      operationId: 'LspDidOpen_deprecated',
      responses: { '200': { description: 'OK' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Call Lsp DidOpen',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LspDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/document-symbols',
    describeRoute({
      deprecated: true,
      description: 'The document symbol request is sent from the client to the server.',
      operationId: 'LspDocumentSymbols_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LspSymbolSchema))),
            },
          },
          description: 'OK',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Call Lsp DocumentSymbols',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          languageId: Schema.String,
          pathToProject: Schema.String,
          uri: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/start',
    describeRoute({
      deprecated: true,
      description: 'Start Lsp server process inside sandbox project',
      operationId: 'LspStart_deprecated',
      responses: { '200': { description: 'OK' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Start Lsp server',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LspServerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/stop',
    describeRoute({
      deprecated: true,
      description: 'Stop Lsp server process inside sandbox project',
      operationId: 'LspStop_deprecated',
      responses: { '200': { description: 'OK' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Stop Lsp server',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LspServerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/workspace-symbols',
    describeRoute({
      deprecated: true,
      description:
        'The workspace symbol request is sent from the client to the server to list project-wide symbols matching the query string.',
      operationId: 'LspWorkspaceSymbols_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LspSymbolSchema))),
            },
          },
          description: 'OK',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Call Lsp WorkspaceSymbols',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          languageId: Schema.String,
          pathToProject: Schema.String,
          query: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/start',
    describeRoute({
      deprecated: true,
      description: 'Start all VNC desktop processes (Xvfb, xfce4, x11vnc, novnc)',
      operationId: 'startComputerUse_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ComputerUseStartResponseSchema)),
            },
          },
          description: 'Computer use processes started successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Start computer use processes',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/stop',
    describeRoute({
      deprecated: true,
      description: 'Stop all VNC desktop processes (Xvfb, xfce4, x11vnc, novnc)',
      operationId: 'stopComputerUse_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ComputerUseStopResponseSchema)),
            },
          },
          description: 'Computer use processes stopped successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Stop computer use processes',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/status',
    describeRoute({
      deprecated: true,
      description: 'Get status of all VNC desktop processes',
      operationId: 'getComputerUseStatus_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ComputerUseStatusResponseSchema)),
            },
          },
          description: 'Computer use status retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get computer use status',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/status',
    describeRoute({
      deprecated: true,
      description: 'Get status of a specific VNC process',
      operationId: 'getProcessStatus_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProcessStatusResponseSchema)),
            },
          },
          description: 'Process status retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get process status',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/restart',
    describeRoute({
      deprecated: true,
      description: 'Restart a specific VNC process',
      operationId: 'restartProcess_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProcessRestartResponseSchema)),
            },
          },
          description: 'Process restarted successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Restart process',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/logs',
    describeRoute({
      deprecated: true,
      description: 'Get logs for a specific VNC process',
      operationId: 'getProcessLogs_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProcessLogsResponseSchema)),
            },
          },
          description: 'Process logs retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get process logs',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/errors',
    describeRoute({
      deprecated: true,
      description: 'Get error logs for a specific VNC process',
      operationId: 'getProcessErrors_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProcessErrorsResponseSchema)),
            },
          },
          description: 'Process errors retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get process errors',
      tags: ['toolbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/position',
    describeRoute({
      deprecated: true,
      description: 'Get current mouse cursor position',
      operationId: 'getMousePosition_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MousePositionSchema)),
            },
          },
          description: 'Mouse position retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get mouse position',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/move',
    describeRoute({
      deprecated: true,
      description: 'Move mouse cursor to specified coordinates',
      operationId: 'moveMouse_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MouseMoveResponseSchema)),
            },
          },
          description: 'Mouse moved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Move mouse',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MouseMoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/click',
    describeRoute({
      deprecated: true,
      description: 'Click mouse at specified coordinates',
      operationId: 'clickMouse_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MouseClickResponseSchema)),
            },
          },
          description: 'Mouse clicked successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Click mouse',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MouseClickRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/drag',
    describeRoute({
      deprecated: true,
      description: 'Drag mouse from start to end coordinates',
      operationId: 'dragMouse_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MouseDragResponseSchema)),
            },
          },
          description: 'Mouse dragged successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Drag mouse',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MouseDragRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/scroll',
    describeRoute({
      deprecated: true,
      description: 'Scroll mouse at specified coordinates',
      operationId: 'scrollMouse_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MouseScrollResponseSchema)),
            },
          },
          description: 'Mouse scrolled successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Scroll mouse',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MouseScrollRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/type',
    describeRoute({
      deprecated: true,
      description: 'Type text using keyboard',
      operationId: 'typeText_deprecated',
      responses: { '200': { description: 'Text typed successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Type text',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KeyboardTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/key',
    describeRoute({
      deprecated: true,
      description: 'Press a key with optional modifiers',
      operationId: 'pressKey_deprecated',
      responses: { '200': { description: 'Key pressed successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Press key',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KeyboardPressRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/hotkey',
    describeRoute({
      deprecated: true,
      description: 'Press a hotkey combination',
      operationId: 'pressHotkey_deprecated',
      responses: { '200': { description: 'Hotkey pressed successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Press hotkey',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KeyboardHotkeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot',
    describeRoute({
      deprecated: true,
      description: 'Take a screenshot of the entire screen',
      operationId: 'takeScreenshot_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScreenshotResponseSchema)),
            },
          },
          description: 'Screenshot taken successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Take screenshot',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region',
    describeRoute({
      deprecated: true,
      description: 'Take a screenshot of a specific region',
      operationId: 'takeRegionScreenshot_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegionScreenshotResponseSchema)),
            },
          },
          description: 'Region screenshot taken successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Take region screenshot',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/compressed',
    describeRoute({
      deprecated: true,
      description: 'Take a compressed screenshot with format, quality, and scale options',
      operationId: 'takeCompressedScreenshot_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompressedScreenshotResponseSchema)),
            },
          },
          description: 'Compressed screenshot taken successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Take compressed screenshot',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region/compressed',
    describeRoute({
      deprecated: true,
      description: 'Take a compressed screenshot of a specific region',
      operationId: 'takeCompressedRegionScreenshot_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompressedScreenshotResponseSchema)),
            },
          },
          description: 'Compressed region screenshot taken successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Take compressed region screenshot',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/info',
    describeRoute({
      deprecated: true,
      description: 'Get information about displays',
      operationId: 'getDisplayInfo_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisplayInfoResponseSchema)),
            },
          },
          description: 'Display info retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get display info',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/windows',
    describeRoute({
      deprecated: true,
      description: 'Get list of open windows',
      operationId: 'getWindows_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WindowsResponseSchema)),
            },
          },
          description: 'Windows list retrieved successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] Get windows',
      tags: ['toolbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
