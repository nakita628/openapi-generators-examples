import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  ListStoredPaymentMethodsResponseSchema,
  OpiRequestSchema,
  OpiResponseSchema,
  PaymentMethodToStoreSchema,
  StoredPaymentMethodRequestSchema,
  StoredPaymentMethodResourceSchema,
  TokenMandateSchema,
} from '../../components/schemas'
import { StoredpaymentmethodsModel } from './model'

export const storedpaymentmethods = new Elysia()
  .model({
    Address: AddressSchema,
    ListStoredPaymentMethodsResponse: ListStoredPaymentMethodsResponseSchema,
    OpiRequest: OpiRequestSchema,
    OpiResponse: OpiResponseSchema,
    PaymentMethodToStore: PaymentMethodToStoreSchema,
    StoredPaymentMethodRequest: StoredPaymentMethodRequestSchema,
    StoredPaymentMethodResource: StoredPaymentMethodResourceSchema,
    TokenMandate: TokenMandateSchema,
  })
  .get('/storedPaymentMethods', ({ query }) => { throw new Error('Not implemented') }, {
    query: StoredpaymentmethodsModel.getStoredPaymentMethodsQuery,
    response: { 200: 'ListStoredPaymentMethodsResponse' },
    detail: {
      tags: ['Recurring'],
      summary: 'Get tokens for stored payment details',
      description:
        "Lists the tokens for stored payment details for the shopper identified in the path, if there are any available. The token ID can be used with payment requests for the shopper's payment. A summary of the stored details is included.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details",
      operationId: 'get-storedPaymentMethods',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/storedPaymentMethods', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StoredpaymentmethodsModel.postStoredPaymentMethodsHeaders,
    body: 'StoredPaymentMethodRequest',
    response: { 201: 'StoredPaymentMethodResource' },
    detail: {
      tags: ['Recurring'],
      summary: 'Create a token to store payment details',
      description:
        "Creates a token to store the shopper's payment details. This token can be used for the shopper's future payments.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details",
      operationId: 'post-storedPaymentMethods',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .delete('/storedPaymentMethods/:storedPaymentMethodId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoredpaymentmethodsModel.deleteStoredPaymentMethodsStoredPaymentMethodIdParams,
    query: StoredpaymentmethodsModel.deleteStoredPaymentMethodsStoredPaymentMethodIdQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['Recurring'],
      summary: 'Delete a token for stored payment details',
      description:
        'Deletes the token identified in the path. The token can no longer be used with payment requests.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* API tokenise payment details',
      operationId: 'delete-storedPaymentMethods-storedPaymentMethodId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
