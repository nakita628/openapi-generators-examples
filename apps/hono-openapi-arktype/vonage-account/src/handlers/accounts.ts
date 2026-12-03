import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorAPIKeyNotFoundSchema,
  ErrorSecretIDNotFoundSchema,
  CreateSecretRequestSchema,
  SecretInfoSchema,
  SecretMgmtLinksSchema,
  BadCredentialsErrorResponse,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:api_key/secrets',
    describeRoute({
      operationId: 'retrieveAPISecrets',
      responses: {
        '200': {
          content: {
            'application/json': {
              example:
                '{\n  "_links": {\n    "self": {\n      "href": "/accounts/abcd1234/secrets"\n    }\n  },\n  "_embedded": {\n    "secrets": [\n      {\n        "_links": {\n          "self": {\n            "href": "/accounts/abcd1234/secrets/01234567-aaaa-bbbb-cccc-defdefdefdef"\n          }\n        },\n        "id": "01234567-aaaa-bbbb-cccc-defdefdefdef",\n        "created_at": "2018-12-03T10:07:23Z"\n      }\n    ]\n  }\n}',
              schema: resolver(
                type({
                  '_embedded?': type({
                    'secrets?': type(SecretInfoSchema).array().describe('Array of API secrets'),
                  }).describe('The single `secrets` key returns an array of API secrets'),
                  '_links?': SecretMgmtLinksSchema,
                }),
              ),
            },
          },
          description: 'The list of your current API secrets',
        },
        '401': BadCredentialsErrorResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorAPIKeyNotFoundSchema) } },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve API Secrets',
      tags: ['Secret Management'],
    }),
    validator('param', type({ api_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:api_key/secrets',
    describeRoute({
      operationId: 'createAPISecret',
      responses: {
        '201': {
          content: {
            'application/json': {
              example:
                '{\n  "_links": {\n    "self": {\n      "href": "/accounts/abcd1234/secrets/01234567-aaaa-bbbb-cccc-defdefdefdef"\n    }\n  },\n  "id": "01234567-aaaa-bbbb-cccc-defdefdefdef",\n  "created_at": "2018-12-03T10:07:23Z"\n}',
              schema: resolver(SecretInfoSchema),
            },
          },
          description: 'Secret created',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'detail?': type('string').describe(
                    'More detail regarding this error, including the API key supplied',
                  ),
                  'instance?': type('string').describe('Internal Trace ID'),
                  'invalid_parameters?': type(
                    type({
                      'name?': type('string').describe('Field name'),
                      'reason?': type('string').describe(
                        'Explanation of why parameter is considered invalid',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'Array of the parameters that are considered invalid, and explanations of why',
                    ),
                  'title?': type('string').describe('Description of the error'),
                  'type?': type('string').describe('URL for further information'),
                }),
              ),
            },
          },
          description:
            'Bad request. This usually indicates valid data but can also occur when a user has exceeded the allowed number of secrets on their account.',
        },
        '401': BadCredentialsErrorResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorAPIKeyNotFoundSchema) } },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Create API Secret',
      tags: ['Secret Management'],
    }),
    validator('param', type({ api_key: 'string' })),
    validator('json', CreateSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:api_key/secrets/:secret_id',
    describeRoute({
      operationId: 'retrieveAPISecret',
      responses: {
        '200': {
          content: {
            'application/json': {
              example:
                '{\n  "_links": {\n    "self": {\n      "href": "/accounts/abcd1234/secrets/01234567-aaaa-bbbb-cccc-defdefdefdef"\n    }\n  },\n  "id": "01234567-aaaa-bbbb-cccc-defdefdefdef",\n  "created_at": "2018-12-03T10:07:23Z"\n}',
              schema: resolver(SecretInfoSchema),
            },
          },
          description: 'API secret response',
        },
        '401': BadCredentialsErrorResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(type(ErrorAPIKeyNotFoundSchema).or(ErrorSecretIDNotFoundSchema)),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve one API Secret',
      tags: ['Secret Management'],
    }),
    validator('param', type({ api_key: 'string', secret_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:api_key/secrets/:secret_id',
    describeRoute({
      operationId: 'revokeAPISecret',
      responses: {
        '204': { description: 'Revoked secret response (without body content)' },
        '401': BadCredentialsErrorResponse,
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'detail?': type('string').describe('More detail regarding this error'),
                  'instance?': type('string').describe('Internal Trace ID'),
                  'title?': type('string').describe('Description of the error'),
                  'type?': type('string').describe('URL for further information'),
                }),
              ),
            },
          },
          description:
            'Operation forbidden by permissions or because this is the only API secret and you are required to have at least one.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(type(ErrorAPIKeyNotFoundSchema).or(ErrorSecretIDNotFoundSchema)),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Revoke an API Secret',
      tags: ['Secret Management'],
    }),
    validator('param', type({ api_key: 'string', secret_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
