import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        region: z.string(),
        name: z.string().exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageCursor: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        realmIdentifier: z.string().exactOptional(),
        realmType: z.string().exactOptional(),
        status: z.string().exactOptional(),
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
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.string() })),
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
      z.object({
        region: z.string(),
        includeOrgMetadata: z.stringbool().exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.string() })),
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
      z.object({
        region: z.string(),
        accessPolicyId: z.string().exactOptional(),
        accessPolicyIds: z.string().exactOptional(),
        accessPolicyName: z.string().exactOptional(),
        accessPolicyRealmIdentifier: z.string().exactOptional(),
        accessPolicyRealmType: z.string().exactOptional(),
        accessPolicyStatus: z.string().exactOptional(),
        expiresAfter: z.string().exactOptional(),
        expiresBefore: z.string().exactOptional(),
        includeExpired: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageCursor: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.string() })),
    validator('json', PostTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tokens/:id',
    describeRoute({
      operationId: 'deleteToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string(),
        orgId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.string() })),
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
      z.object({
        org: z.string().meta({ description: 'slug of the org to restrict the search to' }),
        page: z.coerce
          .bigint()
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'page to retrieve' }),
        pageSize: z.coerce
          .bigint()
          .pipe(z.int64())
          .default(10n)
          .meta({ description: 'page size to retrieve' }),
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
      z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to get' }) }),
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
      z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to update' }) }),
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
      z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to delete' }) }),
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
      z.object({ idOrSlug: z.string().meta({ description: 'id or slug of the stack' }) }),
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
      z.object({
        idOrSlug: z.string().meta({ description: 'id of the stack to check readiness' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
