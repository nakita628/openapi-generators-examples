import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommandSchema,
  CompletionContextSchema,
  CompletionListSchema,
  CompressedScreenshotResponseSchema,
  ComputerUseStartResponseSchema,
  ComputerUseStatusResponseSchema,
  ComputerUseStopResponseSchema,
  DisplayInfoResponseSchema,
  ExecuteResponseSchema,
  FileInfoSchema,
  GitCommitInfoSchema,
  GitCommitResponseSchema,
  GitStatusSchema,
  ListBranchResponseSchema,
  LspSymbolSchema,
  MatchSchema,
  MouseClickResponseSchema,
  MouseDragResponseSchema,
  MouseMoveResponseSchema,
  MousePositionSchema,
  MouseScrollResponseSchema,
  PositionSchema,
  ProcessErrorsResponseSchema,
  ProcessLogsResponseSchema,
  ProcessRestartResponseSchema,
  ProcessStatusResponseSchema,
  ProjectDirResponseSchema,
  PtyCreateResponseSchema,
  PtyListResponseSchema,
  PtySessionInfoSchema,
  RegionScreenshotResponseSchema,
  ReplaceResultSchema,
  ScreenshotResponseSchema,
  SearchFilesResponseSchema,
  SessionExecuteResponseSchema,
  SessionSchema,
  UserHomeDirResponseSchema,
  WindowsResponseSchema,
  WorkDirResponseSchema,
} from '../components'

const t = initTRPC.create()

export const toolboxRouter = t.router({
  getToolboxSandboxIdToolboxProjectDir: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(ProjectDirResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxUserHomeDir: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(UserHomeDirResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxWorkDir: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(WorkDirResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFiles: t.procedure
    .input(type({ sandboxId: 'string', 'path?': 'string' }))
    .output(type(FileInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxFiles: t.procedure
    .input(type({ sandboxId: 'string', 'recursive?': 'boolean', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesDownload: t.procedure
    .input(type({ sandboxId: 'string', path: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesBulkDownload: t.procedure
    .input(
      type({
        sandboxId: 'string',
        paths: type('string[]').describe('List of remote file paths to download'),
      }),
    )
    .output(type('File'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesFind: t.procedure
    .input(type({ sandboxId: 'string', path: 'string', pattern: 'string' }))
    .output(type(MatchSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesFolder: t.procedure
    .input(type({ sandboxId: 'string', path: 'string', mode: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesInfo: t.procedure
    .input(type({ sandboxId: 'string', path: 'string' }))
    .output(FileInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesMove: t.procedure
    .input(type({ sandboxId: 'string', source: 'string', destination: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesPermissions: t.procedure
    .input(
      type({
        sandboxId: 'string',
        path: 'string',
        'owner?': 'string',
        'group?': 'string',
        'mode?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesReplace: t.procedure
    .input(type({ sandboxId: 'string', files: 'string[]', pattern: 'string', newValue: 'string' }))
    .output(type(ReplaceResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxFilesSearch: t.procedure
    .input(type({ sandboxId: 'string', path: 'string', pattern: 'string' }))
    .output(SearchFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesUpload: t.procedure
    .input(type({ sandboxId: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxFilesBulkUpload: t.procedure
    .input(type({ sandboxId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitAdd: t.procedure
    .input(
      type({
        sandboxId: 'string',
        path: 'string',
        files: type('string[]').describe('files to add (use . for all files)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(type({ sandboxId: 'string', path: 'string' }))
    .output(ListBranchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(type({ sandboxId: 'string', path: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxGitBranches: t.procedure
    .input(type({ sandboxId: 'string', path: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitClone: t.procedure
    .input(
      type({
        sandboxId: 'string',
        url: 'string',
        path: 'string',
        'username?': 'string',
        'password?': 'string',
        'branch?': 'string',
        'commit_id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitCommit: t.procedure
    .input(
      type({
        sandboxId: 'string',
        path: 'string',
        message: 'string',
        author: 'string',
        email: 'string',
        'allow_empty?': type('boolean').describe(
          'Allow creating an empty commit when no changes are staged',
        ),
      }),
    )
    .output(GitCommitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitHistory: t.procedure
    .input(type({ sandboxId: 'string', path: 'string' }))
    .output(type(GitCommitInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitPull: t.procedure
    .input(
      type({ sandboxId: 'string', path: 'string', 'username?': 'string', 'password?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitPush: t.procedure
    .input(
      type({ sandboxId: 'string', path: 'string', 'username?': 'string', 'password?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxGitCheckout: t.procedure
    .input(type({ sandboxId: 'string', path: 'string', branch: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxGitStatus: t.procedure
    .input(type({ sandboxId: 'string', path: 'string' }))
    .output(GitStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessExecute: t.procedure
    .input(
      type({
        sandboxId: 'string',
        command: 'string',
        'cwd?': type('string').describe('Current working directory'),
        'timeout?': type('number').describe('Timeout in seconds, defaults to 10 seconds'),
      }),
    )
    .output(ExecuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSession: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(type(SessionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessSession: t.procedure
    .input(
      type({ sandboxId: 'string', sessionId: type('string').describe('The ID of the session') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionId: t.procedure
    .input(type({ sandboxId: 'string', sessionId: 'string' }))
    .output(SessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxProcessSessionSessionId: t.procedure
    .input(type({ sandboxId: 'string', sessionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessSessionSessionIdExec: t.procedure
    .input(
      type({
        sandboxId: 'string',
        sessionId: 'string',
        command: type('string').describe('The command to execute'),
        'runAsync?': type('boolean').describe('Whether to execute the command asynchronously'),
        'async?': type('boolean').describe(
          'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
        ),
      }),
    )
    .output(SessionExecuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandId: t.procedure
    .input(type({ sandboxId: 'string', sessionId: 'string', commandId: 'string' }))
    .output(CommandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogs: t.procedure
    .input(
      type({ sandboxId: 'string', sessionId: 'string', commandId: 'string', 'follow?': 'boolean' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessPty: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(PtyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessPty: t.procedure
    .input(
      type({
        sandboxId: 'string',
        id: type('string').describe('The unique identifier for the PTY session'),
        'cwd?': type('string').describe(
          "Starting directory for the PTY session, defaults to the sandbox's working directory",
        ),
        'envs?': type({}).describe('Environment variables for the PTY session'),
        'cols?': type('number').describe('Number of terminal columns'),
        'rows?': type('number').describe('Number of terminal rows'),
        'lazyStart?': type('boolean').describe(
          'Whether to start the PTY session lazily (only start when first client connects)',
        ),
      }),
    )
    .output(PtyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxProcessPtySessionId: t.procedure
    .input(type({ sandboxId: 'string', sessionId: 'string' }))
    .output(PtySessionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolboxSandboxIdToolboxProcessPtySessionId: t.procedure
    .input(type({ sandboxId: 'string', sessionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxProcessPtySessionIdResize: t.procedure
    .input(
      type({
        sandboxId: 'string',
        sessionId: 'string',
        cols: type('number').describe('Number of terminal columns'),
        rows: type('number').describe('Number of terminal rows'),
      }),
    )
    .output(PtySessionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspCompletions: t.procedure
    .input(
      type({
        sandboxId: 'string',
        languageId: type('string').describe('Language identifier'),
        pathToProject: type('string').describe('Path to the project'),
        uri: type('string').describe('Document URI'),
        position: PositionSchema,
        'context?': CompletionContextSchema,
      }),
    )
    .output(CompletionListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspDidClose: t.procedure
    .input(
      type({
        sandboxId: 'string',
        languageId: type('string').describe('Language identifier'),
        pathToProject: type('string').describe('Path to the project'),
        uri: type('string').describe('Document URI'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspDidOpen: t.procedure
    .input(
      type({
        sandboxId: 'string',
        languageId: type('string').describe('Language identifier'),
        pathToProject: type('string').describe('Path to the project'),
        uri: type('string').describe('Document URI'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxLspDocumentSymbols: t.procedure
    .input(
      type({ sandboxId: 'string', languageId: 'string', pathToProject: 'string', uri: 'string' }),
    )
    .output(type(LspSymbolSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspStart: t.procedure
    .input(
      type({
        sandboxId: 'string',
        languageId: type('string').describe('Language identifier'),
        pathToProject: type('string').describe('Path to the project'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxLspStop: t.procedure
    .input(
      type({
        sandboxId: 'string',
        languageId: type('string').describe('Language identifier'),
        pathToProject: type('string').describe('Path to the project'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxLspWorkspaceSymbols: t.procedure
    .input(
      type({ sandboxId: 'string', languageId: 'string', pathToProject: 'string', query: 'string' }),
    )
    .output(type(LspSymbolSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseStart: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(ComputerUseStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseStop: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(ComputerUseStopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseStatus: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(ComputerUseStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatus: t.procedure
    .input(type({ processName: 'string', sandboxId: 'string' }))
    .output(ProcessStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestart: t.procedure
    .input(type({ processName: 'string', sandboxId: 'string' }))
    .output(ProcessRestartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogs: t.procedure
    .input(type({ processName: 'string', sandboxId: 'string' }))
    .output(ProcessLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrors: t.procedure
    .input(type({ processName: 'string', sandboxId: 'string' }))
    .output(ProcessErrorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseMousePosition: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(MousePositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseMove: t.procedure
    .input(
      type({
        sandboxId: 'string',
        x: type('number').describe('The target X coordinate to move the mouse cursor to'),
        y: type('number').describe('The target Y coordinate to move the mouse cursor to'),
      }),
    )
    .output(MouseMoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseClick: t.procedure
    .input(
      type({
        sandboxId: 'string',
        x: type('number').describe('The X coordinate where to perform the mouse click'),
        y: type('number').describe('The Y coordinate where to perform the mouse click'),
        'button?': type('string').describe(
          'The mouse button to click (left, right, middle). Defaults to left',
        ),
        'double?': type('boolean').describe(
          'Whether to perform a double-click instead of a single click',
        ),
      }),
    )
    .output(MouseClickResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseDrag: t.procedure
    .input(
      type({
        sandboxId: 'string',
        startX: type('number').describe('The starting X coordinate for the drag operation'),
        startY: type('number').describe('The starting Y coordinate for the drag operation'),
        endX: type('number').describe('The ending X coordinate for the drag operation'),
        endY: type('number').describe('The ending Y coordinate for the drag operation'),
        'button?': type('string').describe(
          'The mouse button to use for dragging (left, right, middle). Defaults to left',
        ),
      }),
    )
    .output(MouseDragResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseMouseScroll: t.procedure
    .input(
      type({
        sandboxId: 'string',
        x: type('number').describe('The X coordinate where to perform the scroll operation'),
        y: type('number').describe('The Y coordinate where to perform the scroll operation'),
        direction: type('string').describe('The scroll direction (up, down)'),
        'amount?': type('number').describe('The number of scroll units to scroll. Defaults to 1'),
      }),
    )
    .output(MouseScrollResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardType: t.procedure
    .input(
      type({
        sandboxId: 'string',
        text: type('string').describe('The text to type using the keyboard'),
        'delay?': type('number').describe(
          'Delay in milliseconds between keystrokes. Defaults to 0',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardKey: t.procedure
    .input(
      type({
        sandboxId: 'string',
        key: type('string').describe('The key to press (e.g., a, b, c, enter, space, etc.)'),
        'modifiers?': type('string[]').describe(
          'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postToolboxSandboxIdToolboxComputeruseKeyboardHotkey: t.procedure
    .input(
      type({
        sandboxId: 'string',
        keys: type('string').describe(
          'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshot: t.procedure
    .input(type({ sandboxId: 'string', 'show_cursor?': 'boolean' }))
    .output(ScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotRegion: t.procedure
    .input(
      type({
        sandboxId: 'string',
        'show_cursor?': 'boolean',
        height: 'number',
        width: 'number',
        y: 'number',
        x: 'number',
      }),
    )
    .output(RegionScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotCompressed: t.procedure
    .input(
      type({
        sandboxId: 'string',
        'scale?': 'number',
        'quality?': 'number',
        'format?': 'string',
        'show_cursor?': 'boolean',
      }),
    )
    .output(CompressedScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressed: t.procedure
    .input(
      type({
        sandboxId: 'string',
        'scale?': 'number',
        'quality?': 'number',
        'format?': 'string',
        'show_cursor?': 'boolean',
        height: 'number',
        width: 'number',
        y: 'number',
        x: 'number',
      }),
    )
    .output(CompressedScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseDisplayInfo: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(DisplayInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolboxSandboxIdToolboxComputeruseDisplayWindows: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(WindowsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
