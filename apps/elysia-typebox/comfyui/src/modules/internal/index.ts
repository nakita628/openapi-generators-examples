import { Elysia, t } from 'elysia'
import { InternalModel } from './model'

export const internal = new Elysia()
  .get('/internal/folder_paths', () => { throw new Error('Not implemented') }, {
    response: { 200: InternalModel.getInternalFolderPathsResponse200 },
    detail: {
      tags: [],
      summary: 'Get configured folder paths',
      description:
        'Returns the filesystem paths ComfyUI loads models and assets from, keyed by folder type.',
      operationId: 'getInternalFolderPaths',
    },
  })
  .get('/internal/logs', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get server logs as text',
      description: 'Returns ComfyUI log entries from the in-memory log buffer.',
      operationId: 'getInternalLogs',
    },
  })
  .get('/internal/logs/raw', () => { throw new Error('Not implemented') }, {
    response: { 200: InternalModel.getInternalLogsRawResponse200 },
    detail: {
      tags: [],
      summary: 'Get raw structured log entries',
      description: 'Returns the raw ComfyUI log buffer plus size metadata.',
      operationId: 'getInternalLogsRaw',
    },
  })
  .patch('/internal/logs/subscribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: InternalModel.subscribeToLogsBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Subscribe or unsubscribe a WebSocket client to log streaming',
      description:
        'Subscribes or unsubscribes the current client from live log streaming over the WebSocket.',
      operationId: 'subscribeToLogs',
    },
  })
