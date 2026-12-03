import { Elysia, t } from 'elysia'
import {
  CommandSchema,
  CompletionContextSchema,
  CompletionItemSchema,
  CompletionListSchema,
  CompressedScreenshotResponseSchema,
  ComputerUseStartResponseSchema,
  ComputerUseStatusResponseSchema,
  ComputerUseStopResponseSchema,
  CreateSessionRequestSchema,
  DisplayInfoResponseSchema,
  DownloadFilesSchema,
  ExecuteRequestSchema,
  ExecuteResponseSchema,
  FileInfoSchema,
  FileStatusSchema,
  GitAddRequestSchema,
  GitBranchRequestSchema,
  GitCheckoutRequestSchema,
  GitCloneRequestSchema,
  GitCommitInfoSchema,
  GitCommitRequestSchema,
  GitCommitResponseSchema,
  GitDeleteBranchRequestSchema,
  GitRepoRequestSchema,
  GitStatusSchema,
  KeyboardHotkeyRequestSchema,
  KeyboardPressRequestSchema,
  KeyboardTypeRequestSchema,
  ListBranchResponseSchema,
  LspCompletionParamsSchema,
  LspDocumentRequestSchema,
  LspLocationSchema,
  LspServerRequestSchema,
  LspSymbolSchema,
  MatchSchema,
  MouseClickRequestSchema,
  MouseClickResponseSchema,
  MouseDragRequestSchema,
  MouseDragResponseSchema,
  MouseMoveRequestSchema,
  MouseMoveResponseSchema,
  MousePositionSchema,
  MouseScrollRequestSchema,
  MouseScrollResponseSchema,
  PositionSchema,
  ProcessErrorsResponseSchema,
  ProcessLogsResponseSchema,
  ProcessRestartResponseSchema,
  ProcessStatusResponseSchema,
  ProjectDirResponseSchema,
  PtyCreateRequestSchema,
  PtyCreateResponseSchema,
  PtyListResponseSchema,
  PtyResizeRequestSchema,
  PtySessionInfoSchema,
  RangeSchema,
  RegionScreenshotResponseSchema,
  ReplaceRequestSchema,
  ReplaceResultSchema,
  ScreenshotResponseSchema,
  SearchFilesResponseSchema,
  SessionSchema,
  SessionExecuteRequestSchema,
  SessionExecuteResponseSchema,
  UploadFileSchema,
  UserHomeDirResponseSchema,
  WindowsResponseSchema,
  WorkDirResponseSchema,
} from '../../components/schemas'
import { ToolboxModel } from './model'

export const toolbox = new Elysia()
  .model({
    Command: CommandSchema,
    CompletionContext: CompletionContextSchema,
    CompletionItem: CompletionItemSchema,
    CompletionList: CompletionListSchema,
    CompressedScreenshotResponse: CompressedScreenshotResponseSchema,
    ComputerUseStartResponse: ComputerUseStartResponseSchema,
    ComputerUseStatusResponse: ComputerUseStatusResponseSchema,
    ComputerUseStopResponse: ComputerUseStopResponseSchema,
    CreateSessionRequest: CreateSessionRequestSchema,
    DisplayInfoResponse: DisplayInfoResponseSchema,
    DownloadFiles: DownloadFilesSchema,
    ExecuteRequest: ExecuteRequestSchema,
    ExecuteResponse: ExecuteResponseSchema,
    FileInfo: FileInfoSchema,
    FileStatus: FileStatusSchema,
    GitAddRequest: GitAddRequestSchema,
    GitBranchRequest: GitBranchRequestSchema,
    GitCheckoutRequest: GitCheckoutRequestSchema,
    GitCloneRequest: GitCloneRequestSchema,
    GitCommitInfo: GitCommitInfoSchema,
    GitCommitRequest: GitCommitRequestSchema,
    GitCommitResponse: GitCommitResponseSchema,
    GitDeleteBranchRequest: GitDeleteBranchRequestSchema,
    GitRepoRequest: GitRepoRequestSchema,
    GitStatus: GitStatusSchema,
    KeyboardHotkeyRequest: KeyboardHotkeyRequestSchema,
    KeyboardPressRequest: KeyboardPressRequestSchema,
    KeyboardTypeRequest: KeyboardTypeRequestSchema,
    ListBranchResponse: ListBranchResponseSchema,
    LspCompletionParams: LspCompletionParamsSchema,
    LspDocumentRequest: LspDocumentRequestSchema,
    LspLocation: LspLocationSchema,
    LspServerRequest: LspServerRequestSchema,
    LspSymbol: LspSymbolSchema,
    Match: MatchSchema,
    MouseClickRequest: MouseClickRequestSchema,
    MouseClickResponse: MouseClickResponseSchema,
    MouseDragRequest: MouseDragRequestSchema,
    MouseDragResponse: MouseDragResponseSchema,
    MouseMoveRequest: MouseMoveRequestSchema,
    MouseMoveResponse: MouseMoveResponseSchema,
    MousePosition: MousePositionSchema,
    MouseScrollRequest: MouseScrollRequestSchema,
    MouseScrollResponse: MouseScrollResponseSchema,
    Position: PositionSchema,
    ProcessErrorsResponse: ProcessErrorsResponseSchema,
    ProcessLogsResponse: ProcessLogsResponseSchema,
    ProcessRestartResponse: ProcessRestartResponseSchema,
    ProcessStatusResponse: ProcessStatusResponseSchema,
    ProjectDirResponse: ProjectDirResponseSchema,
    PtyCreateRequest: PtyCreateRequestSchema,
    PtyCreateResponse: PtyCreateResponseSchema,
    PtyListResponse: PtyListResponseSchema,
    PtyResizeRequest: PtyResizeRequestSchema,
    PtySessionInfo: PtySessionInfoSchema,
    Range: RangeSchema,
    RegionScreenshotResponse: RegionScreenshotResponseSchema,
    ReplaceRequest: ReplaceRequestSchema,
    ReplaceResult: ReplaceResultSchema,
    ScreenshotResponse: ScreenshotResponseSchema,
    SearchFilesResponse: SearchFilesResponseSchema,
    Session: SessionSchema,
    SessionExecuteRequest: SessionExecuteRequestSchema,
    SessionExecuteResponse: SessionExecuteResponseSchema,
    UploadFile: UploadFileSchema,
    UserHomeDirResponse: UserHomeDirResponseSchema,
    WindowsResponse: WindowsResponseSchema,
    WorkDirResponse: WorkDirResponseSchema,
  })
  .get('/toolbox/:sandboxId/toolbox/project-dir', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.getProjectDir_deprecatedParams,
    headers: ToolboxModel.getProjectDir_deprecatedHeaders,
    response: { 200: 'ProjectDirResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get sandbox project dir',
      operationId: 'getProjectDir_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/user-home-dir', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.getUserHomeDir_deprecatedParams,
    headers: ToolboxModel.getUserHomeDir_deprecatedHeaders,
    response: { 200: 'UserHomeDirResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get sandbox user home dir',
      operationId: 'getUserHomeDir_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/work-dir', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.getWorkDir_deprecatedParams,
    headers: ToolboxModel.getWorkDir_deprecatedHeaders,
    response: { 200: 'WorkDirResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get sandbox work-dir',
      operationId: 'getWorkDir_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/files', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.listFiles_deprecatedParams,
    query: ToolboxModel.listFiles_deprecatedQuery,
    headers: ToolboxModel.listFiles_deprecatedHeaders,
    response: { 200: ToolboxModel.listFiles_deprecatedResponse200 },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] List files',
      operationId: 'listFiles_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/toolbox/:sandboxId/toolbox/files', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.deleteFile_deprecatedParams,
    query: ToolboxModel.deleteFile_deprecatedQuery,
    headers: ToolboxModel.deleteFile_deprecatedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Delete file',
      description: 'Delete file inside sandbox',
      operationId: 'deleteFile_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/files/download', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.downloadFile_deprecatedParams,
    query: ToolboxModel.downloadFile_deprecatedQuery,
    headers: ToolboxModel.downloadFile_deprecatedHeaders,
    response: { 200: ToolboxModel.downloadFile_deprecatedResponse200 },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Download file',
      description: 'Download file from sandbox',
      operationId: 'downloadFile_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/files/bulk-download', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.downloadFiles_deprecatedParams,
    headers: ToolboxModel.downloadFiles_deprecatedHeaders,
    body: 'DownloadFiles',
    response: { 200: ToolboxModel.downloadFiles_deprecatedResponse200 },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Download multiple files',
      description: 'Streams back a multipart/form-data bundle of the requested paths',
      operationId: 'downloadFiles_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/files/find', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.findInFiles_deprecatedParams,
    query: ToolboxModel.findInFiles_deprecatedQuery,
    headers: ToolboxModel.findInFiles_deprecatedHeaders,
    response: { 200: ToolboxModel.findInFiles_deprecatedResponse200 },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Search for text/pattern in files',
      description: 'Search for text/pattern inside sandbox files',
      operationId: 'findInFiles_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/files/folder', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.createFolder_deprecatedParams,
    query: ToolboxModel.createFolder_deprecatedQuery,
    headers: ToolboxModel.createFolder_deprecatedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Create folder',
      description: 'Create folder inside sandbox',
      operationId: 'createFolder_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/files/info', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.getFileInfo_deprecatedParams,
    query: ToolboxModel.getFileInfo_deprecatedQuery,
    headers: ToolboxModel.getFileInfo_deprecatedHeaders,
    response: { 200: 'FileInfo' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get file info',
      description: 'Get file info inside sandbox',
      operationId: 'getFileInfo_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/files/move', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.moveFile_deprecatedParams,
    query: ToolboxModel.moveFile_deprecatedQuery,
    headers: ToolboxModel.moveFile_deprecatedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Move file',
      description: 'Move file inside sandbox',
      operationId: 'moveFile_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/files/permissions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.setFilePermissions_deprecatedParams,
    query: ToolboxModel.setFilePermissions_deprecatedQuery,
    headers: ToolboxModel.setFilePermissions_deprecatedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Set file permissions',
      description: 'Set file owner/group/permissions inside sandbox',
      operationId: 'setFilePermissions_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/files/replace', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.replaceInFiles_deprecatedParams,
    headers: ToolboxModel.replaceInFiles_deprecatedHeaders,
    body: 'ReplaceRequest',
    response: { 200: ToolboxModel.replaceInFiles_deprecatedResponse200 },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Replace in files',
      description: 'Replace text/pattern in multiple files inside sandbox',
      operationId: 'replaceInFiles_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/files/search', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.searchFiles_deprecatedParams,
    query: ToolboxModel.searchFiles_deprecatedQuery,
    headers: ToolboxModel.searchFiles_deprecatedHeaders,
    response: { 200: 'SearchFilesResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Search files',
      description: 'Search for files inside sandbox',
      operationId: 'searchFiles_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/files/upload', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.uploadFile_deprecatedParams,
    query: ToolboxModel.uploadFile_deprecatedQuery,
    headers: ToolboxModel.uploadFile_deprecatedHeaders,
    body: ToolboxModel.uploadFile_deprecatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Upload file',
      description: 'Upload file inside sandbox',
      operationId: 'uploadFile_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/files/bulk-upload', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.uploadFiles_deprecatedParams,
    headers: ToolboxModel.uploadFiles_deprecatedHeaders,
    body: ToolboxModel.uploadFiles_deprecatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Upload multiple files',
      description: 'Upload multiple files inside sandbox',
      operationId: 'uploadFiles_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/git/add', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.gitAddFiles_deprecatedParams,
    headers: ToolboxModel.gitAddFiles_deprecatedHeaders,
    body: 'GitAddRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Add files',
      description: 'Add files to git commit',
      operationId: 'gitAddFiles_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/git/branches', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.gitListBranches_deprecatedParams,
    query: ToolboxModel.gitListBranches_deprecatedQuery,
    headers: ToolboxModel.gitListBranches_deprecatedHeaders,
    response: { 200: 'ListBranchResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get branch list',
      description: 'Get branch list from git repository',
      operationId: 'gitListBranches_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/git/branches', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.gitCreateBranch_deprecatedParams,
    headers: ToolboxModel.gitCreateBranch_deprecatedHeaders,
    body: 'GitBranchRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Create branch',
      description: 'Create branch on git repository',
      operationId: 'gitCreateBranch_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/toolbox/:sandboxId/toolbox/git/branches', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.gitDeleteBranch_deprecatedParams,
    headers: ToolboxModel.gitDeleteBranch_deprecatedHeaders,
    body: 'GitDeleteBranchRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Delete branch',
      description: 'Delete branch on git repository',
      operationId: 'gitDeleteBranch_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/git/clone', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.gitCloneRepository_deprecatedParams,
    headers: ToolboxModel.gitCloneRepository_deprecatedHeaders,
    body: 'GitCloneRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Clone repository',
      description: 'Clone git repository',
      operationId: 'gitCloneRepository_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/git/commit', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.gitCommitChanges_deprecatedParams,
    headers: ToolboxModel.gitCommitChanges_deprecatedHeaders,
    body: 'GitCommitRequest',
    response: { 200: 'GitCommitResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Commit changes',
      description: 'Commit changes to git repository',
      operationId: 'gitCommitChanges_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/git/history', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.gitGetHistory_deprecatedParams,
    query: ToolboxModel.gitGetHistory_deprecatedQuery,
    headers: ToolboxModel.gitGetHistory_deprecatedHeaders,
    response: { 200: ToolboxModel.gitGetHistory_deprecatedResponse200 },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get commit history',
      description: 'Get commit history from git repository',
      operationId: 'gitGetHistory_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/git/pull', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.gitPullChanges_deprecatedParams,
    headers: ToolboxModel.gitPullChanges_deprecatedHeaders,
    body: 'GitRepoRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Pull changes',
      description: 'Pull changes from remote',
      operationId: 'gitPullChanges_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/git/push', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.gitPushChanges_deprecatedParams,
    headers: ToolboxModel.gitPushChanges_deprecatedHeaders,
    body: 'GitRepoRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Push changes',
      description: 'Push changes to remote',
      operationId: 'gitPushChanges_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/git/checkout', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.gitCheckoutBranch_deprecatedParams,
    headers: ToolboxModel.gitCheckoutBranch_deprecatedHeaders,
    body: 'GitCheckoutRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Checkout branch',
      description: 'Checkout branch or commit in git repository',
      operationId: 'gitCheckoutBranch_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/git/status', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.gitGetStatus_deprecatedParams,
    query: ToolboxModel.gitGetStatus_deprecatedQuery,
    headers: ToolboxModel.gitGetStatus_deprecatedHeaders,
    response: { 200: 'GitStatus' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get git status',
      description: 'Get status from git repository',
      operationId: 'gitGetStatus_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/process/execute', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.executeCommand_deprecatedParams,
    headers: ToolboxModel.executeCommand_deprecatedHeaders,
    body: 'ExecuteRequest',
    response: { 200: 'ExecuteResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Execute command',
      description: 'Execute command synchronously inside sandbox',
      operationId: 'executeCommand_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/process/session', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.listSessions_deprecatedParams,
    headers: ToolboxModel.listSessions_deprecatedHeaders,
    response: { 200: ToolboxModel.listSessions_deprecatedResponse200 },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] List sessions',
      description: 'List all active sessions in the sandbox',
      operationId: 'listSessions_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/process/session', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.createSession_deprecatedParams,
    headers: ToolboxModel.createSession_deprecatedHeaders,
    body: 'CreateSessionRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Create session',
      description: 'Create a new session in the sandbox',
      operationId: 'createSession_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/process/session/:sessionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.getSession_deprecatedParams,
    headers: ToolboxModel.getSession_deprecatedHeaders,
    response: { 200: 'Session' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get session',
      description: 'Get session by ID',
      operationId: 'getSession_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/toolbox/:sandboxId/toolbox/process/session/:sessionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.deleteSession_deprecatedParams,
    headers: ToolboxModel.deleteSession_deprecatedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Delete session',
      description: 'Delete a specific session',
      operationId: 'deleteSession_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/exec',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.executeSessionCommand_deprecatedParams,
      headers: ToolboxModel.executeSessionCommand_deprecatedHeaders,
      body: 'SessionExecuteRequest',
      response: { 200: 'SessionExecuteResponse', 202: 'SessionExecuteResponse' },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Execute command in session',
        description: 'Execute a command in a specific session',
        operationId: 'executeSessionCommand_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.getSessionCommand_deprecatedParams,
      headers: ToolboxModel.getSessionCommand_deprecatedHeaders,
      response: { 200: 'Command' },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Get session command',
        description: 'Get session command by ID',
        operationId: 'getSessionCommand_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId/logs',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.getSessionCommandLogs_deprecatedParams,
      query: ToolboxModel.getSessionCommandLogs_deprecatedQuery,
      headers: ToolboxModel.getSessionCommandLogs_deprecatedHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Get command logs',
        description: 'Get logs for a specific command in a session',
        operationId: 'getSessionCommandLogs_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get('/toolbox/:sandboxId/toolbox/process/pty', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.listPTYSessions_deprecatedParams,
    headers: ToolboxModel.listPTYSessions_deprecatedHeaders,
    response: { 200: 'PtyListResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] List PTY sessions',
      description: 'List all active PTY sessions in the sandbox',
      operationId: 'listPTYSessions_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/process/pty', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.createPTYSession_deprecatedParams,
    headers: ToolboxModel.createPTYSession_deprecatedHeaders,
    body: 'PtyCreateRequest',
    response: { 201: 'PtyCreateResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Create PTY session',
      description: 'Create a new PTY session in the sandbox',
      operationId: 'createPTYSession_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/process/pty/:sessionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.getPTYSession_deprecatedParams,
    headers: ToolboxModel.getPTYSession_deprecatedHeaders,
    response: { 200: 'PtySessionInfo' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get PTY session',
      description: 'Get PTY session information by ID',
      operationId: 'getPTYSession_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/toolbox/:sandboxId/toolbox/process/pty/:sessionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.deletePTYSession_deprecatedParams,
    headers: ToolboxModel.deletePTYSession_deprecatedHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Delete PTY session',
      description: 'Delete a PTY session and terminate the associated process',
      operationId: 'deletePTYSession_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId/resize',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.resizePTYSession_deprecatedParams,
      headers: ToolboxModel.resizePTYSession_deprecatedHeaders,
      body: 'PtyResizeRequest',
      response: { 200: 'PtySessionInfo' },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Resize PTY session',
        description: 'Resize a PTY session',
        operationId: 'resizePTYSession_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .post('/toolbox/:sandboxId/toolbox/lsp/completions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.LspCompletions_deprecatedParams,
    headers: ToolboxModel.LspCompletions_deprecatedHeaders,
    body: 'LspCompletionParams',
    response: { 200: 'CompletionList' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get Lsp Completions',
      description:
        'The Completion request is sent from the client to the server to compute completion items at a given cursor position.',
      operationId: 'LspCompletions_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/lsp/did-close', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.LspDidClose_deprecatedParams,
    headers: ToolboxModel.LspDidClose_deprecatedHeaders,
    body: 'LspDocumentRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Call Lsp DidClose',
      description:
        'The document close notification is sent from the client to the server when the document got closed in the client.',
      operationId: 'LspDidClose_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/lsp/did-open', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.LspDidOpen_deprecatedParams,
    headers: ToolboxModel.LspDidOpen_deprecatedHeaders,
    body: 'LspDocumentRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Call Lsp DidOpen',
      description:
        'The document open notification is sent from the client to the server to signal newly opened text documents.',
      operationId: 'LspDidOpen_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/lsp/document-symbols', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.LspDocumentSymbols_deprecatedParams,
    query: ToolboxModel.LspDocumentSymbols_deprecatedQuery,
    headers: ToolboxModel.LspDocumentSymbols_deprecatedHeaders,
    response: { 200: ToolboxModel.LspDocumentSymbols_deprecatedResponse200 },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Call Lsp DocumentSymbols',
      description: 'The document symbol request is sent from the client to the server.',
      operationId: 'LspDocumentSymbols_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/lsp/start', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.LspStart_deprecatedParams,
    headers: ToolboxModel.LspStart_deprecatedHeaders,
    body: 'LspServerRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Start Lsp server',
      description: 'Start Lsp server process inside sandbox project',
      operationId: 'LspStart_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/lsp/stop', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.LspStop_deprecatedParams,
    headers: ToolboxModel.LspStop_deprecatedHeaders,
    body: 'LspServerRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Stop Lsp server',
      description: 'Stop Lsp server process inside sandbox project',
      operationId: 'LspStop_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/lsp/workspace-symbols', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.LspWorkspaceSymbols_deprecatedParams,
    query: ToolboxModel.LspWorkspaceSymbols_deprecatedQuery,
    headers: ToolboxModel.LspWorkspaceSymbols_deprecatedHeaders,
    response: { 200: ToolboxModel.LspWorkspaceSymbols_deprecatedResponse200 },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Call Lsp WorkspaceSymbols',
      description:
        'The workspace symbol request is sent from the client to the server to list project-wide symbols matching the query string.',
      operationId: 'LspWorkspaceSymbols_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/computeruse/start', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.startComputerUse_deprecatedParams,
    headers: ToolboxModel.startComputerUse_deprecatedHeaders,
    response: { 200: 'ComputerUseStartResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Start computer use processes',
      description: 'Start all VNC desktop processes (Xvfb, xfce4, x11vnc, novnc)',
      operationId: 'startComputerUse_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/computeruse/stop', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.stopComputerUse_deprecatedParams,
    headers: ToolboxModel.stopComputerUse_deprecatedHeaders,
    response: { 200: 'ComputerUseStopResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Stop computer use processes',
      description: 'Stop all VNC desktop processes (Xvfb, xfce4, x11vnc, novnc)',
      operationId: 'stopComputerUse_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/computeruse/status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.getComputerUseStatus_deprecatedParams,
    headers: ToolboxModel.getComputerUseStatus_deprecatedHeaders,
    response: { 200: 'ComputerUseStatusResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get computer use status',
      description: 'Get status of all VNC desktop processes',
      operationId: 'getComputerUseStatus_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/status',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.getProcessStatus_deprecatedParams,
      headers: ToolboxModel.getProcessStatus_deprecatedHeaders,
      response: { 200: 'ProcessStatusResponse' },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Get process status',
        description: 'Get status of a specific VNC process',
        operationId: 'getProcessStatus_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/restart',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.restartProcess_deprecatedParams,
      headers: ToolboxModel.restartProcess_deprecatedHeaders,
      response: { 200: 'ProcessRestartResponse' },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Restart process',
        description: 'Restart a specific VNC process',
        operationId: 'restartProcess_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/logs',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.getProcessLogs_deprecatedParams,
      headers: ToolboxModel.getProcessLogs_deprecatedHeaders,
      response: { 200: 'ProcessLogsResponse' },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Get process logs',
        description: 'Get logs for a specific VNC process',
        operationId: 'getProcessLogs_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/errors',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.getProcessErrors_deprecatedParams,
      headers: ToolboxModel.getProcessErrors_deprecatedHeaders,
      response: { 200: 'ProcessErrorsResponse' },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Get process errors',
        description: 'Get error logs for a specific VNC process',
        operationId: 'getProcessErrors_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get('/toolbox/:sandboxId/toolbox/computeruse/mouse/position', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.getMousePosition_deprecatedParams,
    headers: ToolboxModel.getMousePosition_deprecatedHeaders,
    response: { 200: 'MousePosition' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get mouse position',
      description: 'Get current mouse cursor position',
      operationId: 'getMousePosition_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/computeruse/mouse/move', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.moveMouse_deprecatedParams,
    headers: ToolboxModel.moveMouse_deprecatedHeaders,
    body: 'MouseMoveRequest',
    response: { 200: 'MouseMoveResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Move mouse',
      description: 'Move mouse cursor to specified coordinates',
      operationId: 'moveMouse_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/computeruse/mouse/click', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.clickMouse_deprecatedParams,
    headers: ToolboxModel.clickMouse_deprecatedHeaders,
    body: 'MouseClickRequest',
    response: { 200: 'MouseClickResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Click mouse',
      description: 'Click mouse at specified coordinates',
      operationId: 'clickMouse_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/computeruse/mouse/drag', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.dragMouse_deprecatedParams,
    headers: ToolboxModel.dragMouse_deprecatedHeaders,
    body: 'MouseDragRequest',
    response: { 200: 'MouseDragResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Drag mouse',
      description: 'Drag mouse from start to end coordinates',
      operationId: 'dragMouse_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/toolbox/:sandboxId/toolbox/computeruse/mouse/scroll', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.scrollMouse_deprecatedParams,
    headers: ToolboxModel.scrollMouse_deprecatedHeaders,
    body: 'MouseScrollRequest',
    response: { 200: 'MouseScrollResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Scroll mouse',
      description: 'Scroll mouse at specified coordinates',
      operationId: 'scrollMouse_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/type',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.typeText_deprecatedParams,
      headers: ToolboxModel.typeText_deprecatedHeaders,
      body: 'KeyboardTypeRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Type text',
        description: 'Type text using keyboard',
        operationId: 'typeText_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .post('/toolbox/:sandboxId/toolbox/computeruse/keyboard/key', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.pressKey_deprecatedParams,
    headers: ToolboxModel.pressKey_deprecatedHeaders,
    body: 'KeyboardPressRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Press key',
      description: 'Press a key with optional modifiers',
      operationId: 'pressKey_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/hotkey',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.pressHotkey_deprecatedParams,
      headers: ToolboxModel.pressHotkey_deprecatedHeaders,
      body: 'KeyboardHotkeyRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Press hotkey',
        description: 'Press a hotkey combination',
        operationId: 'pressHotkey_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get('/toolbox/:sandboxId/toolbox/computeruse/screenshot', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.takeScreenshot_deprecatedParams,
    query: ToolboxModel.takeScreenshot_deprecatedQuery,
    headers: ToolboxModel.takeScreenshot_deprecatedHeaders,
    response: { 200: 'ScreenshotResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Take screenshot',
      description: 'Take a screenshot of the entire screen',
      operationId: 'takeScreenshot_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.takeRegionScreenshot_deprecatedParams,
      query: ToolboxModel.takeRegionScreenshot_deprecatedQuery,
      headers: ToolboxModel.takeRegionScreenshot_deprecatedHeaders,
      response: { 200: 'RegionScreenshotResponse' },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Take region screenshot',
        description: 'Take a screenshot of a specific region',
        operationId: 'takeRegionScreenshot_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/compressed',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.takeCompressedScreenshot_deprecatedParams,
      query: ToolboxModel.takeCompressedScreenshot_deprecatedQuery,
      headers: ToolboxModel.takeCompressedScreenshot_deprecatedHeaders,
      response: { 200: 'CompressedScreenshotResponse' },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Take compressed screenshot',
        description: 'Take a compressed screenshot with format, quality, and scale options',
        operationId: 'takeCompressedScreenshot_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region/compressed',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ToolboxModel.takeCompressedRegionScreenshot_deprecatedParams,
      query: ToolboxModel.takeCompressedRegionScreenshot_deprecatedQuery,
      headers: ToolboxModel.takeCompressedRegionScreenshot_deprecatedHeaders,
      response: { 200: 'CompressedScreenshotResponse' },
      detail: {
        tags: ['toolbox'],
        summary: '[DEPRECATED] Take compressed region screenshot',
        description: 'Take a compressed screenshot of a specific region',
        operationId: 'takeCompressedRegionScreenshot_deprecated',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get('/toolbox/:sandboxId/toolbox/computeruse/display/info', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.getDisplayInfo_deprecatedParams,
    headers: ToolboxModel.getDisplayInfo_deprecatedHeaders,
    response: { 200: 'DisplayInfoResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get display info',
      description: 'Get information about displays',
      operationId: 'getDisplayInfo_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/toolbox/:sandboxId/toolbox/computeruse/display/windows', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ToolboxModel.getWindows_deprecatedParams,
    headers: ToolboxModel.getWindows_deprecatedHeaders,
    response: { 200: 'WindowsResponse' },
    detail: {
      tags: ['toolbox'],
      summary: '[DEPRECATED] Get windows',
      description: 'Get list of open windows',
      operationId: 'getWindows_deprecated',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
