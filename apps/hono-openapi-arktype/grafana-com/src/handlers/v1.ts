import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        region: 'string',
        'name?': 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageCursor?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'realmIdentifier?': 'string',
        'realmType?': 'string',
        'status?': 'string',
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
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-request-id': 'string' })),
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
      type({
        region: 'string',
        'includeOrgMetadata?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-request-id': 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-request-id': 'string' })),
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
      type({
        region: 'string',
        'accessPolicyId?': 'string',
        'accessPolicyIds?': 'string',
        'accessPolicyName?': 'string',
        'accessPolicyRealmIdentifier?': 'string',
        'accessPolicyRealmType?': 'string',
        'accessPolicyStatus?': 'string',
        'expiresAfter?': 'string',
        'expiresBefore?': 'string',
        'includeExpired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageCursor?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-request-id': 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-request-id': 'string' })),
    validator('json', PostTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tokens/:id',
    describeRoute({
      operationId: 'deleteToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({})) } },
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        region: 'string',
        'orgId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-request-id': 'string' })),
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
      type({
        org: type('string').describe('slug of the org to restrict the search to'),
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('page to retrieve'),
        pageSize: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('page size to retrieve'),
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
    validator('param', type({ idOrSlug: type('string').describe('id of the stack to get') })),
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
    validator('param', type({ idOrSlug: type('string').describe('id of the stack to update') })),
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
    validator('param', type({ idOrSlug: type('string').describe('id of the stack to delete') })),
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
    validator('param', type({ idOrSlug: type('string').describe('id or slug of the stack') })),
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
      type({ idOrSlug: type('string').describe('id of the stack to check readiness') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
