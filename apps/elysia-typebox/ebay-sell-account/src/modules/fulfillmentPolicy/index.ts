import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  CategoryTypeSchema,
  ErrorSchema,
  ErrorParameterSchema,
  FulfillmentPolicySchema,
  FulfillmentPolicyRequestSchema,
  FulfillmentPolicyResponseSchema,
  RegionSchema,
  RegionSetSchema,
  SetFulfillmentPolicyResponseSchema,
  ShippingOptionSchema,
  ShippingServiceSchema,
  TimeDurationSchema,
} from '../../components/schemas'
import { FulfillmentPolicyModel } from './model'

export const fulfillmentPolicy = new Elysia()
  .model({
    Amount: AmountSchema,
    CategoryType: CategoryTypeSchema,
    Error: ErrorSchema,
    ErrorParameter: ErrorParameterSchema,
    FulfillmentPolicy: FulfillmentPolicySchema,
    FulfillmentPolicyRequest: FulfillmentPolicyRequestSchema,
    FulfillmentPolicyResponse: FulfillmentPolicyResponseSchema,
    Region: RegionSchema,
    RegionSet: RegionSetSchema,
    SetFulfillmentPolicyResponse: SetFulfillmentPolicyResponseSchema,
    ShippingOption: ShippingOptionSchema,
    ShippingService: ShippingServiceSchema,
    TimeDuration: TimeDurationSchema,
  })
  .get('/fulfillment_policy', ({ query }) => { throw new Error('Not implemented') }, {
    query: FulfillmentPolicyModel.getFulfillmentPoliciesQuery,
    response: { 200: 'FulfillmentPolicyResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['fulfillment_policy'],
      description:
        'This method retrieves all the fulfillment policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
      operationId: 'getFulfillmentPolicies',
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
  .post('/fulfillment_policy', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FulfillmentPolicyRequest',
    response: { 201: 'SetFulfillmentPolicyResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['fulfillment_policy'],
      description:
        'This method creates a new fulfillment policy where the policy encapsulates seller\'s terms for fulfilling item purchases. Fulfillment policies include the shipment options that the seller offers to buyers.  <br/><br/>Each policy targets a specific eBay marketplace and a category group type, and you can create multiple policies for each combination. <br/><br/>A successful request returns the <b>getFulfillmentPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class="tablenote"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href="/api-docs/sell/static/seller-accounts/business-policies.html">eBay business policies</a>.</p>  <p><b>Using the eBay standard envelope service (eSE)</b></p>  <p>The eBay standard envelope service (eSE) is a domestic envelope service with tracking through eBay. This service applies to specific Trading Cards categories (not all categories are supported), and to Coins & Paper Money, Postcards, and Stamps. See <a href="/api-docs/sell/static/seller-accounts/using-the-ebay-standard-envelope-service.html" target="_blank">Using the eBay standard envelope (eSE) service</a>.</p>',
      operationId: 'createFulfillmentPolicy',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
    },
  })
  .get('/fulfillment_policy/get_by_policy_name', ({ query }) => { throw new Error('Not implemented') }, {
    query: FulfillmentPolicyModel.getFulfillmentPolicyByNameQuery,
    response: { 200: 'FulfillmentPolicy', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['fulfillment_policy'],
      description:
        'This method retrieves the details for a specific fulfillment policy. In the request, supply both the policy <code>name</code> and its associated <code>marketplace_id</code> as query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
      operationId: 'getFulfillmentPolicyByName',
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
  .get('/fulfillment_policy/:fulfillmentPolicyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FulfillmentPolicyModel.getFulfillmentPolicyParams,
    response: { 200: 'FulfillmentPolicy', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['fulfillment_policy'],
      description:
        'This method retrieves the complete details of a fulfillment policy. Supply the ID of the policy you want to retrieve using the <b>fulfillmentPolicyId</b> path parameter.',
      operationId: 'getFulfillmentPolicy',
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
  .put('/fulfillment_policy/:fulfillmentPolicyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FulfillmentPolicyModel.updateFulfillmentPolicyParams,
    body: 'FulfillmentPolicyRequest',
    response: { 200: 'SetFulfillmentPolicyResponse', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['fulfillment_policy'],
      description:
        'This method updates an existing fulfillment policy. Specify the policy you want to update using the <b>fulfillment_policy_id</b> path parameter. Supply a complete policy payload with the updates you want to make; this call overwrites the existing policy with the new details specified in the payload.',
      operationId: 'updateFulfillmentPolicy',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
    },
  })
  .delete('/fulfillment_policy/:fulfillmentPolicyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FulfillmentPolicyModel.deleteFulfillmentPolicyParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['fulfillment_policy'],
      description:
        'This method deletes a fulfillment policy. Supply the ID of the policy you want to delete in the <b>fulfillmentPolicyId</b> path parameter.',
      operationId: 'deleteFulfillmentPolicy',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
    },
  })
