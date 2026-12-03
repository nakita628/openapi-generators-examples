import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorAPIKeyNotFoundSchema,
  ErrorSecretIDNotFoundSchema,
  CreateSecretRequestSchema,
  SecretInfoSchema,
  SecretMgmtLinksSchema,
  BadCredentialsErrorResponse,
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
                toStandardSchemaV1(
                  Type.Object({
                    _embedded: Type.Optional(
                      Type.Object(
                        {
                          secrets: Type.Optional(
                            Type.Array(SecretInfoSchema, { description: 'Array of API secrets' }),
                          ),
                        },
                        { description: 'The single `secrets` key returns an array of API secrets' },
                      ),
                    ),
                    _links: Type.Optional(SecretMgmtLinksSchema),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorAPIKeyNotFoundSchema)) },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve API Secrets',
      tags: ['Secret Management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ api_key: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(SecretInfoSchema)),
            },
          },
          description: 'Secret created',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(
                      Type.String({
                        description:
                          'More detail regarding this error, including the API key supplied',
                        examples: ['The request failed due to secret validation errors'],
                      }),
                    ),
                    instance: Type.Optional(
                      Type.String({
                        description: 'Internal Trace ID',
                        examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
                      }),
                    ),
                    invalid_parameters: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(
                            Type.String({ description: 'Field name', examples: ['secret'] }),
                          ),
                          reason: Type.Optional(
                            Type.String({
                              description: 'Explanation of why parameter is considered invalid',
                              examples: ['Does not meet complexity requirements'],
                            }),
                          ),
                        }),
                        {
                          description:
                            'Array of the parameters that are considered invalid, and explanations of why',
                        },
                      ),
                    ),
                    title: Type.Optional(
                      Type.String({
                        description: 'Description of the error',
                        examples: ['Bad Request'],
                      }),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description: 'URL for further information',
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorAPIKeyNotFoundSchema)) },
          },
          description: 'Item not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Create API Secret',
      tags: ['Secret Management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ api_key: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateSecretRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(SecretInfoSchema)),
            },
          },
          description: 'API secret response',
        },
        '401': BadCredentialsErrorResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([ErrorAPIKeyNotFoundSchema, ErrorSecretIDNotFoundSchema]),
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
      toStandardSchemaV1(Type.Object({ api_key: Type.String(), secret_id: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(
                      Type.String({
                        description: 'More detail regarding this error',
                        examples: [
                          'Can not delete the last secret. The account must always have at least 1 secret active at any time',
                        ],
                      }),
                    ),
                    instance: Type.Optional(
                      Type.String({
                        description: 'Internal Trace ID',
                        examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
                      }),
                    ),
                    title: Type.Optional(
                      Type.String({
                        description: 'Description of the error',
                        examples: ['Secret Deletion Forbidden'],
                      }),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description: 'URL for further information',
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([ErrorAPIKeyNotFoundSchema, ErrorSecretIDNotFoundSchema]),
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
      toStandardSchemaV1(Type.Object({ api_key: Type.String(), secret_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
