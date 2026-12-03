import { Hono } from 'hono'
import {
  getToolboxSandboxIdToolboxProjectDirHandler,
  getToolboxSandboxIdToolboxUserHomeDirHandler,
  getToolboxSandboxIdToolboxWorkDirHandler,
  getToolboxSandboxIdToolboxFilesHandler,
  deleteToolboxSandboxIdToolboxFilesHandler,
  getToolboxSandboxIdToolboxFilesDownloadHandler,
  postToolboxSandboxIdToolboxFilesBulkDownloadHandler,
  getToolboxSandboxIdToolboxFilesFindHandler,
  postToolboxSandboxIdToolboxFilesFolderHandler,
  getToolboxSandboxIdToolboxFilesInfoHandler,
  postToolboxSandboxIdToolboxFilesMoveHandler,
  postToolboxSandboxIdToolboxFilesPermissionsHandler,
  postToolboxSandboxIdToolboxFilesReplaceHandler,
  getToolboxSandboxIdToolboxFilesSearchHandler,
  postToolboxSandboxIdToolboxFilesUploadHandler,
  postToolboxSandboxIdToolboxFilesBulkUploadHandler,
  postToolboxSandboxIdToolboxGitAddHandler,
  getToolboxSandboxIdToolboxGitBranchesHandler,
  postToolboxSandboxIdToolboxGitBranchesHandler,
  deleteToolboxSandboxIdToolboxGitBranchesHandler,
  postToolboxSandboxIdToolboxGitCloneHandler,
  postToolboxSandboxIdToolboxGitCommitHandler,
  getToolboxSandboxIdToolboxGitHistoryHandler,
  postToolboxSandboxIdToolboxGitPullHandler,
  postToolboxSandboxIdToolboxGitPushHandler,
  postToolboxSandboxIdToolboxGitCheckoutHandler,
  getToolboxSandboxIdToolboxGitStatusHandler,
  postToolboxSandboxIdToolboxProcessExecuteHandler,
  getToolboxSandboxIdToolboxProcessSessionHandler,
  postToolboxSandboxIdToolboxProcessSessionHandler,
  getToolboxSandboxIdToolboxProcessSessionSessionIdHandler,
  deleteToolboxSandboxIdToolboxProcessSessionSessionIdHandler,
  postToolboxSandboxIdToolboxProcessSessionSessionIdExecHandler,
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdHandler,
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsHandler,
  getToolboxSandboxIdToolboxProcessPtyHandler,
  postToolboxSandboxIdToolboxProcessPtyHandler,
  getToolboxSandboxIdToolboxProcessPtySessionIdHandler,
  deleteToolboxSandboxIdToolboxProcessPtySessionIdHandler,
  postToolboxSandboxIdToolboxProcessPtySessionIdResizeHandler,
  postToolboxSandboxIdToolboxLspCompletionsHandler,
  postToolboxSandboxIdToolboxLspDidCloseHandler,
  postToolboxSandboxIdToolboxLspDidOpenHandler,
  getToolboxSandboxIdToolboxLspDocumentSymbolsHandler,
  postToolboxSandboxIdToolboxLspStartHandler,
  postToolboxSandboxIdToolboxLspStopHandler,
  getToolboxSandboxIdToolboxLspWorkspaceSymbolsHandler,
  postToolboxSandboxIdToolboxComputeruseStartHandler,
  postToolboxSandboxIdToolboxComputeruseStopHandler,
  getToolboxSandboxIdToolboxComputeruseStatusHandler,
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusHandler,
  postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestartHandler,
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsHandler,
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsHandler,
  getToolboxSandboxIdToolboxComputeruseMousePositionHandler,
  postToolboxSandboxIdToolboxComputeruseMouseMoveHandler,
  postToolboxSandboxIdToolboxComputeruseMouseClickHandler,
  postToolboxSandboxIdToolboxComputeruseMouseDragHandler,
  postToolboxSandboxIdToolboxComputeruseMouseScrollHandler,
  postToolboxSandboxIdToolboxComputeruseKeyboardTypeHandler,
  postToolboxSandboxIdToolboxComputeruseKeyboardKeyHandler,
  postToolboxSandboxIdToolboxComputeruseKeyboardHotkeyHandler,
  getToolboxSandboxIdToolboxComputeruseScreenshotHandler,
  getToolboxSandboxIdToolboxComputeruseScreenshotRegionHandler,
  getToolboxSandboxIdToolboxComputeruseScreenshotCompressedHandler,
  getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedHandler,
  getToolboxSandboxIdToolboxComputeruseDisplayInfoHandler,
  getToolboxSandboxIdToolboxComputeruseDisplayWindowsHandler,
} from '../routes'

export const toolboxHandler = new Hono()
  .get(
    '/toolbox/:sandboxId/toolbox/project-dir',
    getToolboxSandboxIdToolboxProjectDirHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/user-home-dir',
    getToolboxSandboxIdToolboxUserHomeDirHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/work-dir',
    getToolboxSandboxIdToolboxWorkDirHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files',
    getToolboxSandboxIdToolboxFilesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/files',
    deleteToolboxSandboxIdToolboxFilesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/download',
    getToolboxSandboxIdToolboxFilesDownloadHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-download',
    postToolboxSandboxIdToolboxFilesBulkDownloadHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/find',
    getToolboxSandboxIdToolboxFilesFindHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/folder',
    postToolboxSandboxIdToolboxFilesFolderHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/info',
    getToolboxSandboxIdToolboxFilesInfoHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/move',
    postToolboxSandboxIdToolboxFilesMoveHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/permissions',
    postToolboxSandboxIdToolboxFilesPermissionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/replace',
    postToolboxSandboxIdToolboxFilesReplaceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/files/search',
    getToolboxSandboxIdToolboxFilesSearchHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/upload',
    postToolboxSandboxIdToolboxFilesUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/files/bulk-upload',
    postToolboxSandboxIdToolboxFilesBulkUploadHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/add',
    postToolboxSandboxIdToolboxGitAddHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/branches',
    getToolboxSandboxIdToolboxGitBranchesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/branches',
    postToolboxSandboxIdToolboxGitBranchesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/git/branches',
    deleteToolboxSandboxIdToolboxGitBranchesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/clone',
    postToolboxSandboxIdToolboxGitCloneHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/commit',
    postToolboxSandboxIdToolboxGitCommitHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/history',
    getToolboxSandboxIdToolboxGitHistoryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/pull',
    postToolboxSandboxIdToolboxGitPullHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/push',
    postToolboxSandboxIdToolboxGitPushHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/git/checkout',
    postToolboxSandboxIdToolboxGitCheckoutHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/git/status',
    getToolboxSandboxIdToolboxGitStatusHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/execute',
    postToolboxSandboxIdToolboxProcessExecuteHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session',
    getToolboxSandboxIdToolboxProcessSessionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session',
    postToolboxSandboxIdToolboxProcessSessionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    getToolboxSandboxIdToolboxProcessSessionSessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId',
    deleteToolboxSandboxIdToolboxProcessSessionSessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/exec',
    postToolboxSandboxIdToolboxProcessSessionSessionIdExecHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId',
    getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/session/:sessionId/command/:commandId/logs',
    getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty',
    getToolboxSandboxIdToolboxProcessPtyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty',
    postToolboxSandboxIdToolboxProcessPtyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    getToolboxSandboxIdToolboxProcessPtySessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId',
    deleteToolboxSandboxIdToolboxProcessPtySessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/process/pty/:sessionId/resize',
    postToolboxSandboxIdToolboxProcessPtySessionIdResizeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/completions',
    postToolboxSandboxIdToolboxLspCompletionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-close',
    postToolboxSandboxIdToolboxLspDidCloseHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/did-open',
    postToolboxSandboxIdToolboxLspDidOpenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/document-symbols',
    getToolboxSandboxIdToolboxLspDocumentSymbolsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/start',
    postToolboxSandboxIdToolboxLspStartHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/lsp/stop',
    postToolboxSandboxIdToolboxLspStopHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/lsp/workspace-symbols',
    getToolboxSandboxIdToolboxLspWorkspaceSymbolsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/start',
    postToolboxSandboxIdToolboxComputeruseStartHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/stop',
    postToolboxSandboxIdToolboxComputeruseStopHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/status',
    getToolboxSandboxIdToolboxComputeruseStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/status',
    getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/restart',
    postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestartHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/logs',
    getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/process/:processName/errors',
    getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/position',
    getToolboxSandboxIdToolboxComputeruseMousePositionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/move',
    postToolboxSandboxIdToolboxComputeruseMouseMoveHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/click',
    postToolboxSandboxIdToolboxComputeruseMouseClickHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/drag',
    postToolboxSandboxIdToolboxComputeruseMouseDragHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/mouse/scroll',
    postToolboxSandboxIdToolboxComputeruseMouseScrollHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/type',
    postToolboxSandboxIdToolboxComputeruseKeyboardTypeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/key',
    postToolboxSandboxIdToolboxComputeruseKeyboardKeyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/toolbox/:sandboxId/toolbox/computeruse/keyboard/hotkey',
    postToolboxSandboxIdToolboxComputeruseKeyboardHotkeyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot',
    getToolboxSandboxIdToolboxComputeruseScreenshotHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region',
    getToolboxSandboxIdToolboxComputeruseScreenshotRegionHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/compressed',
    getToolboxSandboxIdToolboxComputeruseScreenshotCompressedHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/screenshot/region/compressed',
    getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/info',
    getToolboxSandboxIdToolboxComputeruseDisplayInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/toolbox/:sandboxId/toolbox/computeruse/display/windows',
    getToolboxSandboxIdToolboxComputeruseDisplayWindowsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
