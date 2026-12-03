import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaymentPolicySchema,
  PaymentPolicyRequestSchema,
  PaymentPolicyResponseSchema,
  SetPaymentPolicyResponseSchema,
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

export const paymentPolicyHandler = new Hono()
  .get(
    '/payment_policy',
    describeRoute({
      description:
        'This method retrieves all the payment policies configured for the marketplace you specify using the <code>marketplace_id</code> query parameter.  <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policies for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get the policies for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
      operationId: 'getPaymentPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentPolicyResponseSchema)),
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
      tags: ['payment_policy'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ marketplace_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_policy',
    describeRoute({
      description:
        'This method creates a new payment policy where the policy encapsulates seller\'s terms for order payments.  <br/><br/>Each policy targets a specific eBay marketplace and category group, and you can create multiple policies for each combination.  <br/><br/>A successful request returns the <b>getPaymentPolicy</b> URI to the new policy in the <b>Location</b> response header and the ID for the new policy is returned in the response payload.  <p class="tablenote"><b>Tip:</b> For details on creating and using the business policies supported by the Account API, see <a href="/api-docs/sell/static/seller-accounts/business-policies.html">eBay business policies</a>.</p>',
      operationId: 'createPaymentPolicy',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetPaymentPolicyResponseSchema)),
            },
          },
          description: 'Created',
          headers: {
            Location: {
              schema: {
                description:
                  'The <b>location</b> response header contains the URL to the newly created payment policy. The URL includes the eBay-assigned <code>paymentPolicyId</code>, which you can use to reference the policy.',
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
              '20405': {
                category: 'REQUEST',
                description: 'Invalid payment method. {fieldName}',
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
      tags: ['payment_policy'],
    }),
    validator('json', toStandardSchemaV1(PaymentPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_policy/get_by_policy_name',
    describeRoute({
      description:
        'This method retrieves the details of a specific payment policy. Supply both the policy <code>name</code> and its associated <code>marketplace_id</code> in the request query parameters.   <br/><br/><b>Marketplaces and locales</b>  <br/><br/>Get the correct policy for a marketplace that supports multiple locales using the <code>Content-Language</code> request header. For example, get a policy for the French locale of the Canadian marketplace by specifying <code>fr-CA</code> for the <code>Content-Language</code> header. Likewise, target the Dutch locale of the Belgium marketplace by setting <code>Content-Language: nl-BE</code>. For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
      operationId: 'getPaymentPolicyByName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentPolicySchema)) },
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
      tags: ['payment_policy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ marketplace_id: Type.String(), name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_policy/:payment_policy_id',
    describeRoute({
      description:
        'This method retrieves the complete details of a payment policy. Supply the ID of the policy you want to retrieve using the <b>paymentPolicyId</b> path parameter.',
      operationId: 'getPaymentPolicy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentPolicySchema)) },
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
      tags: ['payment_policy'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ payment_policy_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment_policy/:payment_policy_id',
    describeRoute({
      description:
        'This method updates an existing payment policy. Specify the policy you want to update using the <b>payment_policy_id</b> path parameter. Supply a complete policy payload with the updates you want to make; this call overwrites the existing policy with the new details specified in the payload.',
      operationId: 'updatePaymentPolicy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetPaymentPolicyResponseSchema)),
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
              '20405': {
                category: 'REQUEST',
                description: 'Invalid payment method. {fieldName}',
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
      tags: ['payment_policy'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ payment_policy_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PaymentPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment_policy/:payment_policy_id',
    describeRoute({
      description:
        'This method deletes a payment policy. Supply the ID of the policy you want to delete in the <b>paymentPolicyId</b> path parameter. ',
      operationId: 'deletePaymentPolicy',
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
      tags: ['payment_policy'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ payment_policy_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
