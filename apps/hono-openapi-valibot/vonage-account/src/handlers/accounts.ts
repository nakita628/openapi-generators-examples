import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    _embedded: v.pipe(
                      v.partial(
                        v.object({
                          secrets: v.pipe(
                            v.array(SecretInfoSchema),
                            v.description('Array of API secrets'),
                          ),
                        }),
                      ),
                      v.description('The single `secrets` key returns an array of API secrets'),
                    ),
                    _links: SecretMgmtLinksSchema,
                  }),
                ),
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
    validator('param', v.object({ api_key: v.string() })),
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
                v.partial(
                  v.object({
                    detail: v.pipe(
                      v.string(),
                      v.description(
                        'More detail regarding this error, including the API key supplied',
                      ),
                      v.metadata({
                        examples: ['The request failed due to secret validation errors'],
                      }),
                    ),
                    instance: v.pipe(
                      v.string(),
                      v.description('Internal Trace ID'),
                      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
                    ),
                    invalid_parameters: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(
                              v.string(),
                              v.description('Field name'),
                              v.metadata({ examples: ['secret'] }),
                            ),
                            reason: v.pipe(
                              v.string(),
                              v.description('Explanation of why parameter is considered invalid'),
                              v.metadata({ examples: ['Does not meet complexity requirements'] }),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Array of the parameters that are considered invalid, and explanations of why',
                      ),
                    ),
                    title: v.pipe(
                      v.string(),
                      v.description('Description of the error'),
                      v.metadata({ examples: ['Bad Request'] }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('URL for further information'),
                      v.metadata({
                        examples: [
                          'https://developer.nexmo.com/api-errors/account/secret-management#validation',
                        ],
                      }),
                    ),
                  }),
                ),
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
    validator('param', v.object({ api_key: v.string() })),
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
              schema: resolver(v.union([ErrorAPIKeyNotFoundSchema, ErrorSecretIDNotFoundSchema])),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve one API Secret',
      tags: ['Secret Management'],
    }),
    validator('param', v.object({ api_key: v.string(), secret_id: v.string() })),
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
                v.partial(
                  v.object({
                    detail: v.pipe(
                      v.string(),
                      v.description('More detail regarding this error'),
                      v.metadata({
                        examples: [
                          'Can not delete the last secret. The account must always have at least 1 secret active at any time',
                        ],
                      }),
                    ),
                    instance: v.pipe(
                      v.string(),
                      v.description('Internal Trace ID'),
                      v.metadata({ examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
                    ),
                    title: v.pipe(
                      v.string(),
                      v.description('Description of the error'),
                      v.metadata({ examples: ['Secret Deletion Forbidden'] }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('URL for further information'),
                      v.metadata({
                        examples: [
                          'https://developer.nexmo.com/api-errors/account/secret-management#delete-last-secret',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Operation forbidden by permissions or because this is the only API secret and you are required to have at least one.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(v.union([ErrorAPIKeyNotFoundSchema, ErrorSecretIDNotFoundSchema])),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Revoke an API Secret',
      tags: ['Secret Management'],
    }),
    validator('param', v.object({ api_key: v.string(), secret_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
