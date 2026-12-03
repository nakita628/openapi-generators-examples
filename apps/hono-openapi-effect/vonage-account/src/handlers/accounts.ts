import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _embedded: Schema.optionalKey(
                      Schema.Struct({
                        secrets: Schema.optionalKey(
                          Schema.Array(SecretInfoSchema).annotate({
                            description: 'Array of API secrets',
                          }),
                        ),
                      }).annotate({
                        description: 'The single `secrets` key returns an array of API secrets',
                      }),
                    ),
                    _links: Schema.optionalKey(SecretMgmtLinksSchema),
                  }),
                ),
              ),
            },
          },
          description: 'The list of your current API secrets',
        },
        '401': BadCredentialsErrorResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorAPIKeyNotFoundSchema)),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve API Secrets',
      tags: ['Secret Management'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(SecretInfoSchema)),
            },
          },
          description: 'Secret created',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'More detail regarding this error, including the API key supplied',
                        jsonSchemaExamples: ['The request failed due to secret validation errors'],
                      }),
                    ),
                    instance: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Internal Trace ID',
                        jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
                      }),
                    ),
                    invalid_parameters: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Field name',
                              jsonSchemaExamples: ['secret'],
                            }),
                          ),
                          reason: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Explanation of why parameter is considered invalid',
                              jsonSchemaExamples: ['Does not meet complexity requirements'],
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          'Array of the parameters that are considered invalid, and explanations of why',
                      }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Description of the error',
                        jsonSchemaExamples: ['Bad Request'],
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'URL for further information',
                        jsonSchemaExamples: [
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorAPIKeyNotFoundSchema)),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Create API Secret',
      tags: ['Secret Management'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateSecretRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SecretInfoSchema)),
            },
          },
          description: 'API secret response',
        },
        '401': BadCredentialsErrorResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([ErrorAPIKeyNotFoundSchema, ErrorSecretIDNotFoundSchema]),
                ),
              ),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve one API Secret',
      tags: ['Secret Management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, secret_id: Schema.String }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'More detail regarding this error',
                        jsonSchemaExamples: [
                          'Can not delete the last secret. The account must always have at least 1 secret active at any time',
                        ],
                      }),
                    ),
                    instance: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Internal Trace ID',
                        jsonSchemaExamples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
                      }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Description of the error',
                        jsonSchemaExamples: ['Secret Deletion Forbidden'],
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'URL for further information',
                        jsonSchemaExamples: [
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([ErrorAPIKeyNotFoundSchema, ErrorSecretIDNotFoundSchema]),
                ),
              ),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Revoke an API Secret',
      tags: ['Secret Management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, secret_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
