import { Elysia, t } from 'elysia'
import {
  CodeSchema,
  ErrorTypeSchema,
  GetLogsSchema,
  LogModeSchema,
  ResponseErrorSchema,
  UpdateStderrLogsSchema,
} from '../../components/schemas'
import { LogsModel } from './model'

export const logs = new Elysia()
  .model({
    Code: CodeSchema,
    ErrorType: ErrorTypeSchema,
    GetLogs: GetLogsSchema,
    LogMode: LogModeSchema,
    ResponseError: ResponseErrorSchema,
    UpdateStderrLogs: UpdateStderrLogsSchema,
  })
  .post('/logs/stderr', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateStderrLogs',
    response: { 204: t.Void(), 401: 'ResponseError' },
    detail: {
      tags: ['Logs'],
      summary: 'Update target of the console logs',
      description:
        'This route lets you specify at runtime the level of the console logs outputted on stderr.',
      operationId: 'update_stderr_target',
      security: [{ Bearer: ['metrics.get', 'metrics.*', '*'] }],
    },
  })
  .post('/logs/stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetLogs',
    response: { 200: LogsModel.get_logsResponse200, 400: 'ResponseError', 401: 'ResponseError' },
    detail: {
      tags: ['Logs'],
      summary: 'Retrieve logs',
      description:
        "Stream logs over HTTP. The format of the logs depends on the configuration specified in the payload.\nThe logs are sent as multi-part, and the stream never stops, so make sure your clients correctly handle that.\nTo make the server stop sending you logs, you can call the `DELETE /logs/stream` route.\n\nThere can only be one listener at a timeand an error will be returned if you call this route while it's being used by another client.",
      operationId: 'get_logs',
      security: [{ Bearer: ['metrics.get', 'metrics.*', '*'] }],
    },
  })
  .delete('/logs/stream', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: 'ResponseError' },
    detail: {
      tags: ['Logs'],
      summary: 'Stop retrieving logs',
      description:
        'Call this route to make the engine stops sending logs through the `POST /logs/stream` route.',
      operationId: 'cancel_logs',
      security: [{ Bearer: ['metrics.get', 'metrics.*', '*'] }],
    },
  })
