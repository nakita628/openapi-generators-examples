import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  CategoryTypeSchema,
  DepositSchema,
  ErrorSchema,
  ErrorParameterSchema,
  PaymentMethodSchema,
  PaymentPolicySchema,
  PaymentPolicyRequestSchema,
  PaymentPolicyResponseSchema,
  RecipientAccountReferenceSchema,
  SetPaymentPolicyResponseSchema,
  TimeDurationSchema,
} from '../../components/schemas'
import { PaymentPolicyModel } from './model'

export const paymentPolicy = new Elysia()
  .model({
    Amount: AmountSchema,
    CategoryType: CategoryTypeSchema,
    Deposit: DepositSchema,
    Error: ErrorSchema,
    ErrorParameter: ErrorParameterSchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentPolicy: PaymentPolicySchema,
    PaymentPolicyRequest: PaymentPolicyRequestSchema,
    PaymentPolicyResponse: PaymentPolicyResponseSchema,
    RecipientAccountReference: RecipientAccountReferenceSchema,
    SetPaymentPolicyResponse: SetPaymentPolicyResponseSchema,
    TimeDuration: TimeDurationSchema,
  })
  .get('/payment_policy', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaymentPolicyModel.getPaymentPoliciesQuery,
    response: { 200: 'PaymentPolicyResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['payment_policy'],
      description:
        'This method retrieves all the payment policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
      operationId: 'getPaymentPolicies',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
    },
  })
  .post('/payment_policy', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentPolicyRequest',
    response: { 201: 'SetPaymentPolicyResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['payment_policy'],
      description:
        'This method creates a new payment policy where the policy encapsulates seller\'s terms for order payments.  <br/><br/>Each policy targets a specific eBay marketplace and category group, and you can create multiple policies for each combination.  <br/><br/>A successful request returns the <b>getPaymentPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class="tablenote"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href="/api-docs/sell/static/seller-accounts/business-policies.html">eBay business policies</a>.</p>',
      operationId: 'createPaymentPolicy',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
    },
  })
  .get('/payment_policy/get_by_policy_name', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaymentPolicyModel.getPaymentPolicyByNameQuery,
    response: { 200: 'PaymentPolicy', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['payment_policy'],
      description:
        'This method retrieves the details of a specific payment policy. Supply both the policy <code>name</code> and its associated <code>marketplace_id</code> in the request query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
      operationId: 'getPaymentPolicyByName',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
    },
  })
  .get('/payment_policy/:payment_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentPolicyModel.getPaymentPolicyParams,
    response: { 200: 'PaymentPolicy', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['payment_policy'],
      description:
        'This method retrieves the complete details of a payment policy. Supply the ID of the policy you want to retrieve using the <b>paymentPolicyId</b> path parameter.',
      operationId: 'getPaymentPolicy',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
    },
  })
  .put('/payment_policy/:payment_policy_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PaymentPolicyModel.updatePaymentPolicyParams,
    body: 'PaymentPolicyRequest',
    response: { 200: 'SetPaymentPolicyResponse', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['payment_policy'],
      description:
        'This method updates an existing payment policy. Specify the policy you want to update using the <b>payment_policy_id</b> path parameter. Supply a complete policy payload with the updates you want to make; this call overwrites the existing policy with the new details specified in the payload.',
      operationId: 'updatePaymentPolicy',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
    },
  })
  .delete('/payment_policy/:payment_policy_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentPolicyModel.deletePaymentPolicyParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['payment_policy'],
      description:
        'This method deletes a payment policy. Supply the ID of the policy you want to delete in the <b>paymentPolicyId</b> path parameter. ',
      operationId: 'deletePaymentPolicy',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
    },
  })
