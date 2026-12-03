import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessPoliciesConfigSchema,
  AccessPolicyListResponseSchema,
  AuthAccessPolicySchema,
  AuthTokenSchema,
  AuthTokenWithSecretSchema,
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  ErrorNotFoundSchema,
  ErrorServiceUnavailableSchema,
  ErrorPayloadSchema,
  PaginatedResponseStackV1Schema,
  StackCheckReadinessV1Schema,
  StackCheckRequestV1Schema,
  StackCheckV1Schema,
  StackConnectionsV1Schema,
  StackCreateRequestV1Schema,
  StackUpdateRequestV1Schema,
  StackV1Schema,
  GetAccessPolicies200ResponseSchema,
  PostAccessPoliciesRequestSchema,
  PostAccessPolicyRequestSchema,
  PostTokensRequestSchema,
  PostTokenRequestSchema,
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

export const v1Handler = new Hono()
  .get(
    '/v1/accesspolicies',
    describeRoute({
      operationId: 'getAccessPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAccessPolicies200ResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get a list of access policies',
      tags: ['accesspolicies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.String(),
          name: Type.Optional(Type.String()),
          orgId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageCursor: Type.Optional(Type.String()),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          realmIdentifier: Type.Optional(Type.String()),
          realmType: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accesspolicies',
    describeRoute({
      operationId: 'postAccessPolicies',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthAccessPolicySchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Create a new access policy',
      tags: ['accesspolicies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.String(),
          orgId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    validator('json', toStandardSchemaV1(PostAccessPoliciesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accesspolicies/config',
    describeRoute({
      operationId: 'getConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessPoliciesConfigSchema)),
            },
          },
          description: 'OK',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get details about the Cloud Access Policy API',
      tags: ['accesspolicies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.String(),
          includeOrgMetadata: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          orgId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accesspolicies/:id',
    describeRoute({
      operationId: 'getAccessPolicy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthAccessPolicySchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get an access policy',
      tags: ['accesspolicies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.String(),
          orgId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accesspolicies/:id',
    describeRoute({
      operationId: 'postAccessPolicy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthAccessPolicySchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Update an access policy',
      tags: ['accesspolicies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.String(),
          orgId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    validator('json', toStandardSchemaV1(PostAccessPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accesspolicies/:id',
    describeRoute({
      operationId: 'deleteAccessPolicy',
      responses: {
        '200': { description: 'OK' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Delete an access policy',
      tags: ['accesspolicies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.String(),
          orgId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    describeRoute({
      operationId: 'getTokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessPolicyListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get a list of tokens',
      tags: ['tokens'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.String(),
          accessPolicyId: Type.Optional(Type.String()),
          accessPolicyIds: Type.Optional(Type.String()),
          accessPolicyName: Type.Optional(Type.String()),
          accessPolicyRealmIdentifier: Type.Optional(Type.String()),
          accessPolicyRealmType: Type.Optional(Type.String()),
          accessPolicyStatus: Type.Optional(Type.String()),
          expiresAfter: Type.Optional(Type.String()),
          expiresBefore: Type.Optional(Type.String()),
          includeExpired: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          name: Type.Optional(Type.String()),
          orgId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageCursor: Type.Optional(Type.String()),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens',
    describeRoute({
      operationId: 'postTokens',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthTokenWithSecretSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Create a new token',
      tags: ['tokens'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.String(),
          orgId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    validator('json', toStandardSchemaV1(PostTokensRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens/:id',
    describeRoute({
      operationId: 'getToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthTokenSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get info for a specific token',
      tags: ['tokens'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.String(),
          orgId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens/:id',
    describeRoute({
      operationId: 'postToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthTokenSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Update a token',
      tags: ['tokens'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.String(),
          orgId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    validator('json', toStandardSchemaV1(PostTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tokens/:id',
    describeRoute({
      operationId: 'deleteToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
          },
          description: 'Element not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Delete a token',
      tags: ['tokens'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          region: Type.String(),
          orgId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks',
    describeRoute({
      operationId: 'listStacksV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedResponseStackV1Schema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorPayloadSchema)) },
          },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String({ description: 'slug of the org to restrict the search to' }),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stacks',
    describeRoute({
      operationId: 'createStackV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StackV1Schema)) } },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorPayloadSchema)) },
          },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator('json', toStandardSchemaV1(StackCreateRequestV1Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stacks/checkUrl',
    describeRoute({
      operationId: 'checkStackSlugV1',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StackCheckV1Schema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorPayloadSchema)) },
          },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator('json', toStandardSchemaV1(StackCheckRequestV1Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks/:idOrSlug',
    describeRoute({
      operationId: 'getStackV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StackV1Schema)) } },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorPayloadSchema)) },
          },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ idOrSlug: Type.String({ description: 'id of the stack to get' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stacks/:idOrSlug',
    describeRoute({
      operationId: 'updateStackV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StackV1Schema)) } },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorPayloadSchema)) },
          },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ idOrSlug: Type.String({ description: 'id of the stack to update' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(StackUpdateRequestV1Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/stacks/:idOrSlug',
    describeRoute({
      operationId: 'deleteStackV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StackV1Schema)) } },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorPayloadSchema)) },
          },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ idOrSlug: Type.String({ description: 'id of the stack to delete' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks/:idOrSlug/connections',
    describeRoute({
      operationId: 'getStackConnectionsV1',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StackConnectionsV1Schema)) },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorPayloadSchema)) },
          },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ idOrSlug: Type.String({ description: 'id or slug of the stack' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks/:idOrSlug/readiness',
    describeRoute({
      operationId: 'checkStackReadinessV1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StackCheckReadinessV1Schema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorPayloadSchema)) },
          },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idOrSlug: Type.String({ description: 'id of the stack to check readiness' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
