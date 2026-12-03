import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { APIKeySchema, APIKeyQuotaSchema } from '../components'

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

export const apiKeysHandler = new Hono()
  .post(
    '/api-keys',
    describeRoute({
      description: '',
      operationId: 'createApiKeys',
      security: [],
      tags: [],
      responses: {
        '200': {
          description: 'Successfully created an API key.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    apiKeyString: Type.String({
                      description:
                        "The API key's actual value. This value is only provided in this response, and can never be retrieved again in the future. Be sure to save it somewhere safe!",
                      examples: ['uRKJSTt0L4RaSkiMj41QTkxM'],
                    }),
                    apiKey: APIKeySchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': {
          description: 'The request is not authorized.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'You do not have permission to access this resource.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({
                      code: Type.String(),
                      name: Type.String(),
                      message: Type.String(),
                      limit: Type.Number(),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          purpose: Type.String({
            description: "The API key's purpose, which restricts how it can be used.",
          }),
          projectId: Type.Optional(
            Type.String({
              description: 'An optional project to restrict the API key to.',
              examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'An optional name for the API key.',
              examples: ['API Key for App 123'],
            }),
          ),
          expiresAt: Type.Optional(
            Type.Number({
              description:
                "The API key's expiration, expressed as a UNIX timestamp in milliseconds.",
            }),
          ),
          aiGatewayQuota: Type.Optional(
            Type.Object(
              {
                limitAmount: Type.Number({ minimum: 1, description: 'The quota limit amount.' }),
                includeByokInQuota: Type.Optional(
                  Type.Boolean({
                    description: 'Whether to include BYOK (Bring Your Own Key) usage in the quota.',
                    default: false,
                  }),
                ),
                refreshPeriod: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('daily'),
                      Type.Literal('weekly'),
                      Type.Literal('monthly'),
                      Type.Literal('none'),
                    ],
                    { description: 'How often the quota refreshes.', default: 'none' },
                  ),
                ),
                alertThresholds: Type.Optional(
                  Type.Array(Type.Union([Type.Literal(50), Type.Literal(75), Type.Literal(100)]), {
                    description:
                      'Spend percentages (a subset of [50, 75, 100]) at which to send a spend alert.',
                  }),
                ),
              },
              { description: 'Optional AI Gateway quota configuration for the API key.' },
            ),
          ),
          metadata: Type.Optional(
            Type.Any({
              description:
                "Optional generic metadata for the API key. The accepted shape depends on the key's `purpose` and is validated on creation; for `ai-gateway` keys this accepts `environment`.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api-keys/:apiKeyID/quota',
    describeRoute({
      description:
        'Set, change, or remove the AI Gateway budget on an API key. Creates the budget if the key does not have one.',
      operationId: 'updateApiKeyQuota',
      security: [{ bearerToken: [] }],
      summary: 'Update an AI Gateway API key budget',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: 'Successfully updated the API key quota.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ apiKey: APIKeySchema, quota: APIKeyQuotaSchema })),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': {
          description: 'The request is not authorized.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'You do not have permission to access this resource.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
        '404': { description: '' },
        '410': { description: '' },
        '429': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({
                      code: Type.String(),
                      name: Type.String(),
                      message: Type.String(),
                      limit: Type.Number(),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Object({ code: Type.String(), message: Type.String() }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          apiKeyID: Type.String({
            description: 'The ID of the API key whose quota should be updated.',
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          limitAmount: Type.Optional(
            Type.Number({
              minimum: 1,
              description: 'The quota limit amount. Required if the quota does not yet exist.',
            }),
          ),
          includeByokInQuota: Type.Optional(
            Type.Boolean({
              description: 'Whether BYOK (Bring Your Own Key) usage counts against the quota.',
            }),
          ),
          refreshPeriod: Type.Optional(
            Type.Union(
              [
                Type.Literal('daily'),
                Type.Literal('weekly'),
                Type.Literal('monthly'),
                Type.Literal('none'),
              ],
              { description: 'How often the quota refreshes.' },
            ),
          ),
          active: Type.Optional(
            Type.Boolean({ description: 'Whether the quota is currently active.' }),
          ),
          archived: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to archive (soft-delete) the quota. The api key itself is unaffected.',
            }),
          ),
          alertThresholds: Type.Optional(
            Type.Array(Type.Union([Type.Literal(50), Type.Literal(75), Type.Literal(100)]), {
              description:
                'Spend percentages (a subset of [50, 75, 100]) at which to send a spend alert. Pass an empty array to disable alerts.',
            }),
          ),
          justification: Type.Optional(
            Type.String({
              description:
                'Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
