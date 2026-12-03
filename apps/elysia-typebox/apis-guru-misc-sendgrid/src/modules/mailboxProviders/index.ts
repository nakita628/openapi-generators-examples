import { Elysia } from 'elysia'
import {
  AdvancedStatsClicksSchema,
  AdvancedStatsClicksOpensSchema,
  AdvancedStatsMailboxProviderSchema,
  AdvancedStatsOpensSchema,
} from '../../components/schemas'
import { MailboxProvidersModel } from './model'

export const mailboxProviders = new Elysia()
  .model({
    AdvancedStatsClicks: AdvancedStatsClicksSchema,
    AdvancedStatsClicksOpens: AdvancedStatsClicksOpensSchema,
    AdvancedStatsMailboxProvider: AdvancedStatsMailboxProviderSchema,
    AdvancedStatsOpens: AdvancedStatsOpensSchema,
  })
  .get('/mailbox_providers/stats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MailboxProvidersModel.GETMailboxProvidersStatsQuery,
    headers: MailboxProvidersModel.GETMailboxProvidersStatsHeaders,
    response: { 200: MailboxProvidersModel.GETMailboxProvidersStatsResponse200 },
    detail: {
      tags: ['Stats'],
      summary: 'Retrieve email statistics by mailbox provider.',
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by recipient mailbox provider.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
      operationId: 'GET_mailbox_providers-stats',
      security: [{ Authorization: [] }],
    },
  })
