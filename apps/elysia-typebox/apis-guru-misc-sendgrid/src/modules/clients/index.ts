import { Elysia } from 'elysia'
import { AdvancedStatsOpensSchema } from '../../components/schemas'
import { ClientsModel } from './model'

export const clients = new Elysia()
  .model({ AdvancedStatsOpens: AdvancedStatsOpensSchema })
  .get('/clients/stats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ClientsModel.GETClientsStatsQuery,
    headers: ClientsModel.GETClientsStatsHeaders,
    response: { 200: ClientsModel.GETClientsStatsResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Retrieve email statistics by client type.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by client type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
      operationId: 'GET_clients-stats',
      security: [{ Authorization: [] }],
    },
  })
  .get('/clients/:client_type/stats', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.GETClientsClientTypeStatsParams,
    query: ClientsModel.GETClientsClientTypeStatsQuery,
    headers: ClientsModel.GETClientsClientTypeStatsHeaders,
    response: { 200: ClientsModel.GETClientsClientTypeStatsResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Retrieve stats by a specific client type.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by a specific client type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\n## Available Client Types\n- phone\n- tablet\n- webmail\n- desktop\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
      operationId: 'GET_clients-client_type-stats',
      security: [{ Authorization: [] }],
    },
  })
