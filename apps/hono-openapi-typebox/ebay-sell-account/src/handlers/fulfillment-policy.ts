import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FulfillmentPolicySchema,
  FulfillmentPolicyRequestSchema,
  FulfillmentPolicyResponseSchema,
  SetFulfillmentPolicyResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const fulfillmentPolicyHandler = new Hono()
  .get(
    '/fulfillment_policy',
    describeRoute({
      description:
        'This method retrieves all the fulfillment policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
      operationId: 'getFulfillmentPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FulfillmentPolicyResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20401': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20403': {
                category: 'REQUEST',
                description: 'Invalid {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20404': {
                category: 'REQUEST',
                description: '{fieldName} not found.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
              '20501': {
                category: 'APPLICATION',
                description: 'Service unavailable. Please try again in next 24 hours.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
      tags: ['fulfillment_policy'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ marketplace_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fulfillment_policy/',
    describeRoute({
      description:
        'This method creates a new fulfillment policy where the policy encapsulates seller\'s terms for fulfilling item purchases. Fulfillment policies include the shipment options that the seller offers to buyers.  <br/><br/>Each policy targets a specific eBay marketplace and a category group type, and you can create multiple policies for each combination. <br/><br/>A successful request returns the <b>getFulfillmentPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class="tablenote"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href="/api-docs/sell/static/seller-accounts/business-policies.html">eBay business policies</a>.</p>  <p><b>Using the eBay standard envelope service (eSE)</b></p>  <p>The eBay standard envelope service (eSE) is a domestic envelope service with tracking through eBay. This service applies to specific Trading Cards categories (not all categories are supported), and to Coins & Paper Money, Postcards, and Stamps. See <a href="/api-docs/sell/static/seller-accounts/using-the-ebay-standard-envelope-service.html" target="_blank">Using the eBay standard envelope (eSE) service</a>.</p>',
      operationId: 'createFulfillmentPolicy',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetFulfillmentPolicyResponseSchema)),
            },
          },
          description: 'Created',
          headers: {
            Location: {
              schema: {
                description:
                  'The <b>location</b> response header contains the URL to the newly created fulfillment policy. The URL includes the eBay-assigned <code>fulfillmentPolicyId</code>, which you can use to reference the policy.',
                type: 'string',
              },
            },
          },
          'x-response-codes': {
            errors: {
              '20200': {
                category: 'BUSINESS',
                description: 'Warning. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20201': {
                category: 'BUSINESS',
                description:
                  '{fieldName} (Click and Collect Program) can not be enabled for this seller or marketplace.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20400': {
                category: 'REQUEST',
                description: 'Invalid request. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20401': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20402': {
                category: 'REQUEST',
                description: 'Invalid input. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20403': {
                category: 'REQUEST',
                description: 'Invalid {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
              '20501': {
                category: 'APPLICATION',
                description: 'Service unavailable. Please try again in next 24 hours.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
      tags: ['fulfillment_policy'],
    }),
    validator('json', toStandardSchemaV1(FulfillmentPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fulfillment_policy/get_by_policy_name',
    describeRoute({
      description:
        'This method retrieves the details for a specific fulfillment policy. In the request, supply both the policy <code>name</code> and its associated <code>marketplace_id</code> as query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
      operationId: 'getFulfillmentPolicyByName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FulfillmentPolicySchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20401': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20403': {
                category: 'REQUEST',
                description: 'Invalid {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20404': {
                category: 'REQUEST',
                description: '{fieldName} not found.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
              '20501': {
                category: 'APPLICATION',
                description: 'Service unavailable. Please try again in next 24 hours.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
      tags: ['fulfillment_policy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ marketplace_id: Type.String(), name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fulfillment_policy/:fulfillmentPolicyId',
    describeRoute({
      description:
        'This method retrieves the complete details of a fulfillment policy. Supply the ID of the policy you want to retrieve using the <b>fulfillmentPolicyId</b> path parameter.',
      operationId: 'getFulfillmentPolicy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FulfillmentPolicySchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20403': {
                category: 'REQUEST',
                description: 'Invalid {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20404': {
                category: 'REQUEST',
                description: '{fieldName} not found.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
              '20501': {
                category: 'APPLICATION',
                description: 'Service unavailable. Please try again in next 24 hours.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
      tags: ['fulfillment_policy'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fulfillmentPolicyId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fulfillment_policy/:fulfillmentPolicyId',
    describeRoute({
      description:
        'This method updates an existing fulfillment policy. Specify the policy you want to update using the <b>fulfillment_policy_id</b> path parameter. Supply a complete policy payload with the updates you want to make; this call overwrites the existing policy with the new details specified in the payload.',
      operationId: 'updateFulfillmentPolicy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetFulfillmentPolicyResponseSchema)),
            },
          },
          description: 'OK',
          'x-response-codes': {
            errors: {
              '20200': {
                category: 'BUSINESS',
                description: 'Warning. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20201': {
                category: 'BUSINESS',
                description:
                  '{fieldName} (Click and Collect Program) can not be enabled for this seller or marketplace.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20400': {
                category: 'REQUEST',
                description: 'Invalid request. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20401': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20402': {
                category: 'REQUEST',
                description: 'Invalid input. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20403': {
                category: 'REQUEST',
                description: 'Invalid {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20404': {
                category: 'REQUEST',
                description: '{fieldName} not found.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
              '20501': {
                category: 'APPLICATION',
                description: 'Service unavailable. Please try again in next 24 hours.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
      tags: ['fulfillment_policy'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fulfillmentPolicyId: Type.String() }))),
    validator('json', toStandardSchemaV1(FulfillmentPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fulfillment_policy/:fulfillmentPolicyId',
    describeRoute({
      description:
        'This method deletes a fulfillment policy. Supply the ID of the policy you want to delete in the <b>fulfillmentPolicyId</b> path parameter.',
      operationId: 'deleteFulfillmentPolicy',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20401': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20402': {
                category: 'REQUEST',
                description: 'Invalid input. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20403': {
                category: 'REQUEST',
                description: 'Invalid {fieldName}. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '20404': {
                category: 'REQUEST',
                description: '{fieldName} not found.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '20409': {
                category: 'BUSINESS',
                description: 'Invalid default policy type. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '21409': {
                category: 'BUSINESS',
                description: 'Invalid default for category type. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
              '22409': {
                category: 'BUSINESS',
                description: 'Invalid target default policy. {additionalInfo}',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
              '20501': {
                category: 'APPLICATION',
                description: 'Service unavailable. Please try again in next 24 hours.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
      tags: ['fulfillment_policy'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fulfillmentPolicyId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
