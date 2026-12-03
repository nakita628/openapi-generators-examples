import { Elysia } from 'elysia'
import {
  AddressSchema,
  BankAccountSchema,
  CardSchema,
  NameSchema,
  RecurringSchema,
  RecurringDetailSchema,
  RecurringDetailWrapperSchema,
  RecurringDetailsRequestSchema,
  RecurringDetailsResultSchema,
  ServiceErrorSchema,
  TokenDetailsSchema,
} from '../../components/schemas'
import { ListrecurringdetailsModel } from './model'

export const listrecurringdetails = new Elysia()
  .model({
    Address: AddressSchema,
    BankAccount: BankAccountSchema,
    Card: CardSchema,
    Name: NameSchema,
    Recurring: RecurringSchema,
    RecurringDetail: RecurringDetailSchema,
    RecurringDetailWrapper: RecurringDetailWrapperSchema,
    RecurringDetailsRequest: RecurringDetailsRequestSchema,
    RecurringDetailsResult: RecurringDetailsResultSchema,
    ServiceError: ServiceErrorSchema,
    TokenDetails: TokenDetailsSchema,
  })
  .post('/listRecurringDetails', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RecurringDetailsRequest',
    response: {
      200: 'RecurringDetailsResult',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Get stored payment details',
      description:
        'Lists the stored payment details for a shopper, if there are any available. The recurring detail ID can be used with a regular authorisation request to charge the shopper. A summary of the payment detail is returned for presentation to the shopper.\n\nFor more information, refer to [Retrieve stored details](https://docs.adyen.com/classic-integration/recurring-payments/retrieve-stored-details/).',
      operationId: 'post-listRecurringDetails',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
