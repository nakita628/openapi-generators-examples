import { Elysia } from 'elysia'
import { HistoryModel } from './model'

export const history = new Elysia()
  .get('/history', () => { throw new Error('Not implemented') }, {
    response: {
      200: HistoryModel.get_activity_metricsResponse200,
      401: HistoryModel.get_activity_metricsResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get activity graph data',
      description:
        'Request data needed to generate the total queries over time graph. The sum of the values in the individual data arrays may be smaller than the total number of queries for the corresponding timestamp. The remaining queries are queries that do not fit into the shown categories (e.g. database busy, unknown status queries, etc.).\n',
      operationId: 'get_activity_metrics',
    },
  })
  .get('/history/clients', ({ query }) => { throw new Error('Not implemented') }, {
    query: HistoryModel.get_client_metricsQuery,
    response: {
      200: HistoryModel.get_client_metricsResponse200,
      401: HistoryModel.get_client_metricsResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get per-client activity graph data',
      description:
        'Request data needed to generate the \\"Client activity over last 24 hours\\" graph.\nThis endpoint returns the top N clients, sorted by total number of queries within 24 hours. If N is set to 0, all clients will be returned.\nThe client name is only available if the client\'s IP address can be resolved to a hostname.\n\nThe last client returned is a special client that contains the total number of queries that were not sent by any of the other shown clients , i.e. queries that were sent by clients that are not in the top N. This client is always present, even if it has 0 queries and can be identified by the special name "other clients" (mind the space in the hostname) and the IP address "0.0.0.0".\n\nNote that, due to privacy settings, the returned data may also be empty.\n',
      operationId: 'get_client_metrics',
    },
  })
  .get('/history/database', ({ query }) => { throw new Error('Not implemented') }, {
    query: HistoryModel.get_activity_metrics_databaseQuery,
    response: {
      200: HistoryModel.get_activity_metrics_databaseResponse200,
      401: HistoryModel.get_activity_metrics_databaseResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get activity graph data (long-term data)',
      description: 'Request long-term data needed to generate the activity graph\n',
      operationId: 'get_activity_metrics_database',
    },
  })
  .get('/history/database/clients', () => { throw new Error('Not implemented') }, {
    response: {
      200: HistoryModel.get_client_metrics_databaseResponse200,
      401: HistoryModel.get_client_metrics_databaseResponse401,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get per-client activity graph data (long-term data)',
      description: 'Request long-term data needed to generate the client activity graph\n',
      operationId: 'get_client_metrics_database',
    },
  })
