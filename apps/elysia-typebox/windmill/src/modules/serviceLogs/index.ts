import { Elysia, t } from 'elysia'
import { ServiceLogsModel } from './model'

export const serviceLogs = new Elysia()
  .get('/service_logs/list_files', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServiceLogsModel.listLogFilesQuery,
    response: { 200: ServiceLogsModel.listLogFilesResponse200 },
    detail: {
      tags: ['service_logs'],
      summary: 'list log files ordered by timestamp',
      operationId: 'listLogFiles',
    },
  })
  .get('/service_logs/get_log_file/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceLogsModel.getLogFileParams,
    response: { 200: t.Void() },
    detail: { tags: ['service_logs'], summary: 'get log file by path', operationId: 'getLogFile' },
  })
