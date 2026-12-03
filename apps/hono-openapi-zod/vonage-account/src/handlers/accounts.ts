import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  _embedded: z
                    .object({
                      secrets: z
                        .array(SecretInfoSchema)
                        .meta({ description: 'Array of API secrets' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'The single `secrets` key returns an array of API secrets',
                    })
                    .exactOptional(),
                  _links: SecretMgmtLinksSchema.exactOptional(),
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
    validator('param', z.object({ api_key: z.string() })),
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
                z.object({
                  detail: z
                    .string()
                    .meta({
                      description:
                        'More detail regarding this error, including the API key supplied',
                      examples: ['The request failed due to secret validation errors'],
                    })
                    .exactOptional(),
                  instance: z
                    .string()
                    .meta({
                      description: 'Internal Trace ID',
                      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
                    })
                    .exactOptional(),
                  invalid_parameters: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ description: 'Field name', examples: ['secret'] })
                          .exactOptional(),
                        reason: z
                          .string()
                          .meta({
                            description: 'Explanation of why parameter is considered invalid',
                            examples: ['Does not meet complexity requirements'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array of the parameters that are considered invalid, and explanations of why',
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({ description: 'Description of the error', examples: ['Bad Request'] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description: 'URL for further information',
                      examples: [
                        'https://developer.nexmo.com/api-errors/account/secret-management#validation',
                      ],
                    })
                    .exactOptional(),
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
    validator('param', z.object({ api_key: z.string() })),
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
              schema: resolver(z.xor([ErrorAPIKeyNotFoundSchema, ErrorSecretIDNotFoundSchema])),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve one API Secret',
      tags: ['Secret Management'],
    }),
    validator('param', z.object({ api_key: z.string(), secret_id: z.string() })),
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
                z.object({
                  detail: z
                    .string()
                    .meta({
                      description: 'More detail regarding this error',
                      examples: [
                        'Can not delete the last secret. The account must always have at least 1 secret active at any time',
                      ],
                    })
                    .exactOptional(),
                  instance: z
                    .string()
                    .meta({
                      description: 'Internal Trace ID',
                      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({
                      description: 'Description of the error',
                      examples: ['Secret Deletion Forbidden'],
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description: 'URL for further information',
                      examples: [
                        'https://developer.nexmo.com/api-errors/account/secret-management#delete-last-secret',
                      ],
                    })
                    .exactOptional(),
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
              schema: resolver(z.xor([ErrorAPIKeyNotFoundSchema, ErrorSecretIDNotFoundSchema])),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Revoke an API Secret',
      tags: ['Secret Management'],
    }),
    validator('param', z.object({ api_key: z.string(), secret_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
