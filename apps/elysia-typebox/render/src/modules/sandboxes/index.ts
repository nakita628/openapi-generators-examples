import { Elysia, t } from 'elysia'
import {
  CursorSchema,
  ErrorSchema,
  ExecutionWithCursorSchema,
  SandboxWithCursorSchema,
} from '../../components/schemas'
import { SandboxesModel } from './model'

export const sandboxes = new Elysia()
  .model({
    Cursor: CursorSchema,
    Error: ErrorSchema,
    ExecutionWithCursor: ExecutionWithCursorSchema,
    SandboxWithCursor: SandboxWithCursorSchema,
  })
  .get('/sandboxes', ({ query }) => { throw new Error('Not implemented') }, {
    query: SandboxesModel.listSandboxesQuery,
    response: {
      200: SandboxesModel.listSandboxesResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'List sandboxes',
      description:
        'List sandboxes in a workspace. Each request must specify one workspace. Sandboxes run in the region of their sandbox group.\n',
      operationId: 'list-sandboxes',
    },
  })
  .post('/sandboxes', ({ body }) => { throw new Error('Not implemented') }, {
    body: SandboxesModel.createSandboxBody,
    response: {
      201: SandboxesModel.createSandboxResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Create sandbox',
      description:
        'Create a sandbox and return its initial state. The sandbox might still be starting when the response is returned. To use a saved snapshot or custom image, provide `snapshotId`, `snapshotName`, `buildId`, or `buildName`.\n',
      operationId: 'create-sandbox',
    },
  })
  .get('/sandboxes/:sandboxId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SandboxesModel.retrieveSandboxParams,
    query: SandboxesModel.retrieveSandboxQuery,
    response: {
      200: SandboxesModel.retrieveSandboxResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox',
      description: 'Retrieve the sandbox with the provided ID.',
      operationId: 'retrieve-sandbox',
    },
  })
  .get('/sandboxes/:sandboxId/execs', ({ query }) => { throw new Error('Not implemented') }, {
    query: SandboxesModel.listSandboxExecutionsQuery,
    response: {
      200: SandboxesModel.listSandboxExecutionsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'List executions',
      description: 'List execution records for the sandbox, ordered by start time, newest first.',
      operationId: 'list-sandbox-executions',
    },
  })
  .get('/sandboxes/:sandboxId/execs/:execId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SandboxesModel.retrieveSandboxExecutionParams,
    response: {
      200: SandboxesModel.retrieveSandboxExecutionResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Retrieve execution',
      description: 'Retrieve one execution record for the sandbox.',
      operationId: 'retrieve-sandbox-execution',
    },
  })
  .post('/sandboxes/:sandboxId/terminate', () => { throw new Error('Not implemented') }, {
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Terminate sandbox',
      description:
        'Terminate the sandbox with the provided ID. Returns HTTP 204 even if the sandbox is already terminated. You can also terminate a sandbox while it is starting (`creating`).\n',
      operationId: 'terminate-sandbox',
    },
  })
  .post('/sandboxes/:sandboxId/suspend', () => { throw new Error('Not implemented') }, {
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Suspend sandbox',
      description:
        'Suspend the running sandbox with the provided ID. Returns HTTP 202 after the sandbox starts suspending, or if it is already `suspending` or `suspended`. Retrieve the sandbox until its status is `suspended`. Open commands and connections end. The next connection resumes the sandbox.\n',
      operationId: 'suspend-sandbox',
    },
  })
  .post('/sandboxes/:sandboxId/snapshots', ({ body }) => { throw new Error('Not implemented') }, {
    body: SandboxesModel.createSandboxSnapshotBody,
    response: {
      202: SandboxesModel.createSandboxSnapshotResponse202,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Create sandbox snapshot',
      description:
        'Capture a snapshot of a running sandbox. Returns HTTP 202 with the snapshot in `creating` status. Retrieve the snapshot until its status is `available` or `failed`. The sandbox continues running, with a brief pause when capturing a runtime snapshot.\n',
      operationId: 'create-sandbox-snapshot',
    },
  })
  .post('/sandboxes/:sandboxId/runs/:operation/token', ({ params }) => { throw new Error('Not implemented') }, {
    params: SandboxesModel.connectSandboxRunParams,
    response: {
      201: SandboxesModel.connectSandboxRunResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Create a connect token for a sandbox run',
      description:
        'Create a short-lived connect token for a command run in this sandbox. Send the command to the URL in the response, using the token as the bearer token. The token authorizes only the requested operation.\n',
      operationId: 'connect-sandbox-run',
    },
  })
  .post('/sandboxes/:sandboxId/files/:operation/token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SandboxesModel.connectSandboxFilesParams,
    query: SandboxesModel.connectSandboxFilesQuery,
    response: {
      201: SandboxesModel.connectSandboxFilesResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Mint a connect token for a sandbox file transfer',
      description:
        'Create a short-lived connect token for a file upload or download. Transfer the file directly to or from the URL in the response, using the token as the bearer token. The token authorizes only the specified sandbox, operation, and path. Its expiration time is returned in `expiresAt`.\n\nUse `application/octet-stream` for a single file or `application/x-tar` for a directory archive. For gzip compression, also set `Content-Encoding: gzip`. Directory downloads return `application/x-tar` with `Content-Encoding: gzip`.\n',
      operationId: 'connect-sandbox-files',
    },
  })
