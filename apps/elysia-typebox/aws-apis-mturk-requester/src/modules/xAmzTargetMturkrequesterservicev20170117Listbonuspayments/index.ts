import { Elysia } from 'elysia'
import {
  BonusPaymentSchema,
  BonusPaymentListSchema,
  CurrencyAmountSchema,
  CustomerIdSchema,
  EntityIdSchema,
  IntegerSchema,
  ListBonusPaymentsRequestSchema,
  ListBonusPaymentsResponseSchema,
  PaginationTokenSchema,
  RequestErrorSchema,
  ResultSizeSchema,
  ServiceFaultSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117ListbonuspaymentsModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Listbonuspayments = new Elysia()
  .model({
    BonusPayment: BonusPaymentSchema,
    BonusPaymentList: BonusPaymentListSchema,
    CurrencyAmount: CurrencyAmountSchema,
    CustomerId: CustomerIdSchema,
    EntityId: EntityIdSchema,
    Integer: IntegerSchema,
    ListBonusPaymentsRequest: ListBonusPaymentsRequestSchema,
    ListBonusPaymentsResponse: ListBonusPaymentsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    RequestError: RequestErrorSchema,
    ResultSize: ResultSizeSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetMturkrequesterservicev20170117ListbonuspaymentsModel.ListBonusPaymentsQuery,
      headers:
        XAmzTargetMturkrequesterservicev20170117ListbonuspaymentsModel.ListBonusPaymentsHeaders,
      body: 'ListBonusPaymentsRequest',
      response: { 200: 'ListBonusPaymentsResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          ' The <code>ListBonusPayments</code> operation retrieves the amounts of bonuses you have paid to Workers for a given HIT or assignment. ',
        operationId: 'ListBonusPayments',
      },
    },
  )
