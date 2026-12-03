import { Elysia } from 'elysia'
import {
  AdvancedStatsClicksSchema,
  AdvancedStatsClicksOpensSchema,
  AdvancedStatsOpensSchema,
} from '../../components/schemas'
import { GeoModel } from './model'

export const geo = new Elysia()
  .model({
    AdvancedStatsClicks: AdvancedStatsClicksSchema,
    AdvancedStatsClicksOpens: AdvancedStatsClicksOpensSchema,
    AdvancedStatsOpens: AdvancedStatsOpensSchema,
  })
  .get('/geo/stats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GeoModel.GETGeoStatsQuery,
    headers: GeoModel.GETGeoStatsHeaders,
    response: { 200: GeoModel.GETGeoStatsResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Retrieve email statistics by country and state/province.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by country and state/province.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [User Guide](https://sendgrid.com/docs/User_Guide/Statistics/index.html).',
      operationId: 'GET_geo-stats',
      security: [{ Authorization: [] }],
    },
  })
