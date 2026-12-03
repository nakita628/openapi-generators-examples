import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { LogsModel } from './model'

export const logs = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/logs/:service', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LogsModel.logs_logs__service__getParams,
    query: LogsModel.logs_logs__service__getQuery,
    response: { 200: LogsModel.logs_logs__service__getResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['App', 'Logs'],
      summary: 'Logs',
      description:
        '**Access:** Admin role required.\n\nGet logs for the requested service (frigate/nginx/go2rtc)',
      operationId: 'logs_logs__service__get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
