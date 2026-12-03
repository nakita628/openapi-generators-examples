import { Elysia } from 'elysia'
import {
  CurrencyAmountSchema,
  GetAccountBalanceRequestSchema,
  GetAccountBalanceResponseSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117GetaccountbalanceModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Getaccountbalance = new Elysia()
  .model({
    CurrencyAmount: CurrencyAmountSchema,
    GetAccountBalanceRequest: GetAccountBalanceRequestSchema,
    GetAccountBalanceResponse: GetAccountBalanceResponseSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117GetaccountbalanceModel.GetAccountBalanceHeaders,
      body: 'GetAccountBalanceRequest',
      response: { 200: 'GetAccountBalanceResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          'The <code>GetAccountBalance</code> operation retrieves the Prepaid HITs balance in your Amazon Mechanical Turk account if you are a Prepaid Requester. Alternatively, this operation will retrieve the remaining available AWS Billing usage if you have enabled AWS Billing. Note: If you have enabled AWS Billing and still have a remaining Prepaid HITs balance, this balance can be viewed on the My Account page in the Requester console.',
        operationId: 'GetAccountBalance',
      },
    },
  )
