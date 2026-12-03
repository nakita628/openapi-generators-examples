import { Elysia, t } from 'elysia'
import {
  DisputeSummaryResponseSchema,
  PaymentDisputeSummarySchema,
  SimpleAmountSchema,
} from '../../components/schemas'
import { PaymentDisputeSummaryModel } from './model'

export const paymentDisputeSummary = new Elysia()
  .model({
    DisputeSummaryResponse: DisputeSummaryResponseSchema,
    PaymentDisputeSummary: PaymentDisputeSummarySchema,
    SimpleAmount: SimpleAmountSchema,
  })
  .get('/payment_dispute_summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaymentDisputeSummaryModel.getPaymentDisputeSummariesQuery,
    response: { 200: 'DisputeSummaryResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['payment_dispute'],
      summary: 'Search Payment Dispute by Filters',
      description:
        'This method is used retrieve one or more payment disputes filed against the seller. These payment disputes can be open or recently closed. The following filter types are available in the request payload to control the payment disputes that are returned:<ul><li>Dispute filed against a specific order (<b>order_id</b> parameter is used)</li><li>Dispute(s) filed by a specific buyer (<b>buyer_username</b> parameter is used)</li><li>Dispute(s) filed within a specific date range (<b>open_date_from</b> and/or <b>open_date_to</b> parameters are used)</li><li>Disputes in a specific state (<b>payment_dispute_status</b> parameter is used)</li></ul>More than one of these filter types can be used together. See the request payload request fields for more information about how each filter is used.<br><br>If none of the filters are used, all open and recently closed payment disputes are returned.<br><br>Pagination is also available. See the <b>limit</b> and <b>offset</b> fields for more information on how pagination is used for this method.',
      operationId: 'getPaymentDisputeSummaries',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.payment.dispute'] }],
    },
  })
