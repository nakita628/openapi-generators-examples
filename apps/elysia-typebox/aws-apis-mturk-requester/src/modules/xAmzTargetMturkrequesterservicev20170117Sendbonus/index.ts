import { Elysia } from 'elysia'
import {
  CurrencyAmountSchema,
  CustomerIdSchema,
  EntityIdSchema,
  IdempotencyTokenSchema,
  RequestErrorSchema,
  SendBonusRequestSchema,
  SendBonusResponseSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117SendbonusModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Sendbonus = new Elysia()
  .model({
    CurrencyAmount: CurrencyAmountSchema,
    CustomerId: CustomerIdSchema,
    EntityId: EntityIdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    RequestError: RequestErrorSchema,
    SendBonusRequest: SendBonusRequestSchema,
    SendBonusResponse: SendBonusResponseSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMturkrequesterservicev20170117SendbonusModel.SendBonusHeaders,
    body: 'SendBonusRequest',
    response: { 200: 'SendBonusResponse', 480: 'ServiceFault', 481: 'RequestError' },
    detail: {
      tags: [],
      description:
        " The <code>SendBonus</code> operation issues a payment of money from your account to a Worker. This payment happens separately from the reward you pay to the Worker when you approve the Worker's assignment. The SendBonus operation requires the Worker's ID and the assignment ID as parameters to initiate payment of the bonus. You must include a message that explains the reason for the bonus payment, as the Worker may not be expecting the payment. Amazon Mechanical Turk collects a fee for bonus payments, similar to the HIT listing fee. This operation fails if your account does not have enough funds to pay for both the bonus and the fees. ",
      operationId: 'SendBonus',
    },
  })
