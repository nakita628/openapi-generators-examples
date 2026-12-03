import { Elysia } from 'elysia'
import { AdvancedStatsOpensSchema } from '../../components/schemas'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .model({ AdvancedStatsOpens: AdvancedStatsOpensSchema })
  .get('/devices/stats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DevicesModel.GETDevicesStatsQuery,
    headers: DevicesModel.GETDevicesStatsHeaders,
    response: { 200: DevicesModel.GETDevicesStatsResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Retrieve email statistics by device type.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by the device type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\n## Available Device Types\n| **Device** | **Description** | **Example** |\n|---|---|---|\n| Desktop | Email software on desktop computer. | I.E., Outlook, Sparrow, or Apple Mail. |\n| Webmail |\tA web-based email client. | I.E., Yahoo, Google, AOL, or Outlook.com. |\n| Phone | A smart phone. | iPhone, Android, Blackberry, etc.\n| Tablet | A tablet computer. | iPad, android based tablet, etc. |\n| Other | An unrecognized device. |\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
      operationId: 'GET_devices-stats',
      security: [{ Authorization: [] }],
    },
  })
