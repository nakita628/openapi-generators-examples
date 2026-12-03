import { Elysia, t } from 'elysia'
import { AmountSchema, SummaryReportResponseSchema } from '../../components/schemas'
import { PromotionSummaryReportModel } from './model'

export const promotionSummaryReport = new Elysia()
  .model({ Amount: AmountSchema, SummaryReportResponse: SummaryReportResponseSchema })
  .get('/promotion_summary_report', ({ query }) => { throw new Error('Not implemented') }, {
    query: PromotionSummaryReportModel.getPromotionSummaryReportQuery,
    response: { 200: 'SummaryReportResponse', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['promotion_summary_report'],
      description:
        'This method generates a report that summarizes the seller\'s promotions for the specified eBay marketplace. The report returns information on <code>RUNNING</code>, <code>PAUSED</code>, and <code>ENDED</code> promotions (deleted reports are not returned) and summarizes the seller\'s campaign performance for all promotions on a given site.  <br><br>For information about summary reports, see <a href="/api-docs/sell/static/marketing/pm-summary-report.html">Reading the item promotion Summary report</a>.',
      operationId: 'getPromotionSummaryReport',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
