import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  PromotionReportDetailSchema,
  PromotionsReportPagedCollectionSchema,
} from '../../components/schemas'
import { PromotionReportModel } from './model'

export const promotionReport = new Elysia()
  .model({
    Amount: AmountSchema,
    PromotionReportDetail: PromotionReportDetailSchema,
    PromotionsReportPagedCollection: PromotionsReportPagedCollectionSchema,
  })
  .get('/promotion_report', ({ query }) => { throw new Error('Not implemented') }, {
    query: PromotionReportModel.getPromotionReportsQuery,
    response: { 200: 'PromotionsReportPagedCollection', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['promotion_report'],
      description:
        "This method generates a report that lists the seller's running, paused, and ended promotions for the specified eBay marketplace. The result set can be filtered by the promotion status and the number of results to return. You can also supply <i>keywords</i> to limit the report to promotions that contain the specified keywords. <br><br>Specify the eBay marketplace for which you want the report run using the <b>marketplace_id</b> query parameter. Supply additional query parameters to control the report as needed.",
      operationId: 'getPromotionReports',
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
