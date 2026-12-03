import { Elysia } from 'elysia'
import { AdvancedStatsClicksSchema } from '../../components/schemas'
import { BrowsersModel } from './model'

export const browsers = new Elysia()
  .model({ AdvancedStatsClicks: AdvancedStatsClicksSchema })
  .get('/browsers/stats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BrowsersModel.GETBrowsersStatsQuery,
    headers: BrowsersModel.GETBrowsersStatsHeaders,
    response: { 200: BrowsersModel.GETBrowsersStatsResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Retrieve email statistics by browser.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by browser type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
      operationId: 'GET_browsers-stats',
      security: [{ Authorization: [] }],
    },
  })
