import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  EventSourceNameSchema,
  EventSourceStateSchema,
  InternalExceptionSchema,
  LimitMax100Schema,
  ListPartnerEventSourceAccountsRequestSchema,
  ListPartnerEventSourceAccountsResponseSchema,
  NextTokenSchema,
  OperationDisabledExceptionSchema,
  PartnerEventSourceAccountSchema,
  PartnerEventSourceAccountListSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsListpartnereventsourceaccountsModel } from './model'

export const xAmzTargetAwseventsListpartnereventsourceaccounts = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    EventSourceName: EventSourceNameSchema,
    EventSourceState: EventSourceStateSchema,
    InternalException: InternalExceptionSchema,
    LimitMax100: LimitMax100Schema,
    ListPartnerEventSourceAccountsRequest: ListPartnerEventSourceAccountsRequestSchema,
    ListPartnerEventSourceAccountsResponse: ListPartnerEventSourceAccountsResponseSchema,
    NextToken: NextTokenSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
    PartnerEventSourceAccount: PartnerEventSourceAccountSchema,
    PartnerEventSourceAccountList: PartnerEventSourceAccountListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ListPartnerEventSourceAccounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwseventsListpartnereventsourceaccountsModel.ListPartnerEventSourceAccountsHeaders,
    body: 'ListPartnerEventSourceAccountsRequest',
    response: {
      200: 'ListPartnerEventSourceAccountsResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalException',
      482: 'OperationDisabledException',
    },
    detail: {
      tags: [],
      description:
        'An SaaS partner can use this operation to display the Amazon Web Services account ID that a particular partner event source name is associated with. This operation is not used by Amazon Web Services customers.',
      operationId: 'ListPartnerEventSourceAccounts',
    },
  })
