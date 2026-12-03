import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const v1Handler = new Hono()
  .get(
    '/v1/accesspolicies',
    describeRoute({
      operationId: 'getAccessPolicies',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAccessPolicies200ResponseSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get a list of access policies',
      tags: ['accesspolicies'],
    }),
    validator(
      'query',
      v.object({
        region: v.string(),
        name: v.optional(v.string()),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageCursor: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        realmIdentifier: v.optional(v.string()),
        realmType: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accesspolicies',
    describeRoute({
      operationId: 'postAccessPolicies',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthAccessPolicySchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorServiceUnavailableSchema) } },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Create a new access policy',
      tags: ['accesspolicies'],
    }),
    validator(
      'query',
      v.object({
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'x-request-id': v.string() })),
    validator('json', PostAccessPoliciesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accesspolicies/config',
    describeRoute({
      operationId: 'getConfig',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccessPoliciesConfigSchema) } },
          description: 'OK',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get details about the Cloud Access Policy API',
      tags: ['accesspolicies'],
    }),
    validator(
      'query',
      v.object({
        region: v.string(),
        includeOrgMetadata: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accesspolicies/:id',
    describeRoute({
      operationId: 'getAccessPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthAccessPolicySchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get an access policy',
      tags: ['accesspolicies'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accesspolicies/:id',
    describeRoute({
      operationId: 'postAccessPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthAccessPolicySchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorServiceUnavailableSchema) } },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Update an access policy',
      tags: ['accesspolicies'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'x-request-id': v.string() })),
    validator('json', PostAccessPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accesspolicies/:id',
    describeRoute({
      operationId: 'deleteAccessPolicy',
      responses: {
        '200': { description: 'OK' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorServiceUnavailableSchema) } },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Delete an access policy',
      tags: ['accesspolicies'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'x-request-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    describeRoute({
      operationId: 'getTokens',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccessPolicyListResponseSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get a list of tokens',
      tags: ['tokens'],
    }),
    validator(
      'query',
      v.object({
        region: v.string(),
        accessPolicyId: v.optional(v.string()),
        accessPolicyIds: v.optional(v.string()),
        accessPolicyName: v.optional(v.string()),
        accessPolicyRealmIdentifier: v.optional(v.string()),
        accessPolicyRealmType: v.optional(v.string()),
        accessPolicyStatus: v.optional(v.string()),
        expiresAfter: v.optional(v.string()),
        expiresBefore: v.optional(v.string()),
        includeExpired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        name: v.optional(v.string()),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageCursor: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens',
    describeRoute({
      operationId: 'postTokens',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthTokenWithSecretSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorServiceUnavailableSchema) } },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Create a new token',
      tags: ['tokens'],
    }),
    validator(
      'query',
      v.object({
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'x-request-id': v.string() })),
    validator('json', PostTokensRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens/:id',
    describeRoute({
      operationId: 'getToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthTokenSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      summary: 'Get info for a specific token',
      tags: ['tokens'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens/:id',
    describeRoute({
      operationId: 'postToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthTokenSchema) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorServiceUnavailableSchema) } },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Update a token',
      tags: ['tokens'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'x-request-id': v.string() })),
    validator('json', PostTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tokens/:id',
    describeRoute({
      operationId: 'deleteToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'OK',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorInvalidCredentialsSchema) } },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorForbiddenSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Element not found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
          description: 'Invalid arguments: wrong or missing parameters',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorServiceUnavailableSchema) } },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Delete a token',
      tags: ['tokens'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        region: v.string(),
        orgId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'x-request-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks',
    describeRoute({
      operationId: 'listStacksV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedResponseStackV1Schema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'query',
      v.object({
        org: v.pipe(v.string(), v.description('slug of the org to restrict the search to')),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '1',
          ),
          v.description('page to retrieve'),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '10',
          ),
          v.description('page size to retrieve'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stacks',
    describeRoute({
      operationId: 'createStackV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StackV1Schema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator('json', StackCreateRequestV1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stacks/checkUrl',
    describeRoute({
      operationId: 'checkStackSlugV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StackCheckV1Schema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator('json', StackCheckRequestV1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks/:idOrSlug',
    describeRoute({
      operationId: 'getStackV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StackV1Schema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'param',
      v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to get')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/stacks/:idOrSlug',
    describeRoute({
      operationId: 'updateStackV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StackV1Schema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'param',
      v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to update')) }),
    ),
    validator('json', StackUpdateRequestV1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/stacks/:idOrSlug',
    describeRoute({
      operationId: 'deleteStackV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StackV1Schema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'param',
      v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to delete')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks/:idOrSlug/connections',
    describeRoute({
      operationId: 'getStackConnectionsV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StackConnectionsV1Schema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'param',
      v.object({ idOrSlug: v.pipe(v.string(), v.description('id or slug of the stack')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stacks/:idOrSlug/readiness',
    describeRoute({
      operationId: 'checkStackReadinessV1',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StackCheckReadinessV1Schema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      tags: ['stacks'],
    }),
    validator(
      'param',
      v.object({
        idOrSlug: v.pipe(v.string(), v.description('id of the stack to check readiness')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
