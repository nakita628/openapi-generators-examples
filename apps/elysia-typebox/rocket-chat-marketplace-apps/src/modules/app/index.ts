import { Elysia } from 'elysia'
import { AppModel } from './model'

export const app = new Elysia().get('/app/:id/logs', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
  params: AppModel.getAppIdLogsParams,
  query: AppModel.getAppIdLogsQuery,
  headers: AppModel.getAppIdLogsHeaders,
  response: {
    200: AppModel.getAppIdLogsResponse200,
    400: AppModel.getAppIdLogsResponse400,
    401: AppModel.getAppIdLogsResponse401,
    404: AppModel.getAppIdLogsResponse404,
  },
  detail: {
    tags: ['Manage Apps'],
    summary: "Get an App's Logs",
    description: "Use this endpoint to get a specific app's logs for your workspace.",
    operationId: 'get-app-:id-logs',
  },
})
