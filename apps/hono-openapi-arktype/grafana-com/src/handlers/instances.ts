import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  ErrorNotFoundSchema,
  ErrorServiceUnavailableSchema,
  FormattedApiInstanceSchema,
  FormattedApiInstancePluginSchema,
  FormattedApiInstanceReadinessSchema,
  CreateServiceAccountBodySchema,
  CreateServiceAccountTokenBodySchema,
  ErrorPayloadSchema,
  FormattedApiInstanceConnectionsSchema,
  InstanceUsersResponseSchema,
  NewApiKeyResultSchema,
  ServiceAccountDTOSchema,
  ServiceAccountProfileDTOSchema,
  ServiceAccountSearchResponseSchema,
  TokenDTOSchema,
  GetInstances200ResponseSchema,
  PostInstancesRequestSchema,
  PostInstanceRequestSchema,
  GetInstancePlugins200ResponseSchema,
  PostInstancePluginsRequestSchema,
  PostInstancePluginRequestSchema,
} from '../components'

export const instancesHandler = new Hono()
  .get(
    '/instances',
    describeRoute({
      operationId: 'getInstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetInstances200ResponseSchema) } },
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
      summary: 'Get a list of instances',
      tags: ['instances'],
    }),
    validator(
      'query',
      type({
        'cluster?': 'string',
        'clusterIdIn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'direction?': "'asc' | 'desc'",
        'hosted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': 'string',
        'idIn?': 'string',
        'idMin?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includeLabels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includePromCurrentActiveSeries?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'labels?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'nameIn?': 'string',
        'orderBy?':
          "'id' | 'name' | 'version' | 'createdAt' | 'runningVersion' | 'billingActiveUsers' | 'billingGrafanaActiveUsers' | 'billingOnCallActiveUsers' | 'currentActiveUsers' | 'currentActiveAdminUsers' | 'currentActiveEditorUsers' | 'currentActiveViewerUsers'",
        'orgId?': 'string',
        'orgIdIn?': 'string',
        'orgSlug?': 'string',
        'orgSlugIn?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'plan?': 'string',
        'planIn?': 'string',
        'planNot?': 'string',
        'region?': 'string',
        'regionIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'slug?': 'string',
        'slugIn?': 'string',
        'status?': 'string',
        'updatedOrCreatedAtMin?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': 'string',
        'version?': 'string',
        'versionIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'versionNot?': 'string',
        'versionNotIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances',
    describeRoute({
      operationId: 'postInstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiInstanceSchema) } },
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
      summary: 'Create a new instance',
      tags: ['instances'],
    }),
    validator('header', type({ 'x-request-id': 'string' })),
    validator('json', PostInstancesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId',
    describeRoute({
      operationId: 'getInstance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiInstanceSchema) } },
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
      summary: 'Gets an instance',
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: 'string' })),
    validator(
      'query',
      type({
        'config?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId',
    describeRoute({
      operationId: 'postInstance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiInstanceSchema) } },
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
      summary: 'Updates an instance',
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: 'string' })),
    validator('header', type({ 'x-request-id': 'string' })),
    validator('json', PostInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId',
    describeRoute({
      operationId: 'deleteInstance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiInstanceSchema) } },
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
      summary: 'Deletes an instance',
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: 'string' })),
    validator('header', type({ 'x-request-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins',
    describeRoute({
      operationId: 'getInstancePlugins',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetInstancePlugins200ResponseSchema) },
          },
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
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: 'string' })),
    validator(
      'query',
      type({
        'direction?': "'asc' | 'desc'",
        'orderBy?': "'instanceId' | 'pluginId' | 'pluginSlug' | 'pluginName'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins',
    describeRoute({
      operationId: 'postInstancePlugins',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiInstancePluginSchema) } },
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
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: 'string' })),
    validator('header', type({ 'x-request-id': 'string' })),
    validator('json', PostInstancePluginsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    describeRoute({
      operationId: 'getInstancePlugin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiInstancePluginSchema) } },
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
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: 'string', pluginSlugOrId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    describeRoute({
      operationId: 'postInstancePlugin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiInstancePluginSchema) } },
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
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: 'string', pluginSlugOrId: 'string' })),
    validator('header', type({ 'x-request-id': 'string' })),
    validator('json', PostInstancePluginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    describeRoute({
      operationId: 'deleteInstancePlugin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FormattedApiInstancePluginSchema) } },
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
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: 'string', pluginSlugOrId: 'string' })),
    validator(
      'query',
      type({
        'noRestart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-request-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/readiness',
    describeRoute({
      operationId: 'getInstanceReadiness',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FormattedApiInstanceReadinessSchema) },
          },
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
      summary: "Gets an instance's readiness status",
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/connections',
    describeRoute({
      deprecated: true,
      operationId: 'getConnections',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FormattedApiInstanceConnectionsSchema) },
          },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      summary:
        "Gets an instance's connectivity information (InfluxDB, OTEL, AWS private link, etc.)",
      tags: ['stacks'],
    }),
    validator('param', type({ instanceId: type('string').describe('id or slug of the instance') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts',
    describeRoute({
      operationId: 'postInstanceServiceAccounts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceAccountDTOSchema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      summary: 'Creates a service account on a Grafana instance',
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: type('string').describe('id or slug of the instance') })),
    validator('header', type({ 'x-request-id?': 'string' })),
    validator('json', CreateServiceAccountBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/search',
    describeRoute({
      operationId: 'getInstanceServiceAccountsSearch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceAccountSearchResponseSchema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      summary: 'Search service accounts on a Grafana instance with paging',
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: type('string').describe('id or slug of the instance') })),
    validator(
      'query',
      type({
        'perpage?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('number of service accounts per page'),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('page number to return'),
        'query?': type('string').describe('filter by service account name or login'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    describeRoute({
      operationId: 'getInstanceServiceAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceAccountProfileDTOSchema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      summary: 'Gets a service account on a Grafana instance',
      tags: ['instances'],
    }),
    validator(
      'param',
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    describeRoute({
      operationId: 'deleteInstanceServiceAccount',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      summary: 'Deletes a service account on a Grafana instance',
      tags: ['instances'],
    }),
    validator(
      'param',
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    describeRoute({
      operationId: 'getInstanceServiceAccountTokens',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(TokenDTOSchema).array()) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      summary: "Get a service account's tokens on a Grafana instance",
      tags: ['instances'],
    }),
    validator(
      'param',
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    describeRoute({
      operationId: 'postInstanceServiceAccountTokens',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NewApiKeyResultSchema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      summary: 'Creates a service account token on a Grafana instance',
      tags: ['instances'],
    }),
    validator(
      'param',
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string' })),
    validator('json', CreateServiceAccountTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens/:tokenId',
    describeRoute({
      operationId: 'deleteInstanceServiceAccountToken',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      summary: 'Delete a service account token on a Grafana instance',
      tags: ['instances'],
    }),
    validator(
      'param',
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
        tokenId: type('string').describe('id of the service account token'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/users',
    describeRoute({
      operationId: 'getInstanceUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstanceUsersResponseSchema) } },
          description: 'OK',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorPayloadSchema) } },
          description: 'Error',
        },
      },
      summary: 'Gets instance active users',
      tags: ['instances'],
    }),
    validator('param', type({ instanceId: type('string').describe('id or slug of the instance') })),
    validator(
      'query',
      type({
        'active?': type('string').describe(
          'only return users seen in the last month, ignored when activeSince is set',
        ),
        'activeSince?': type('string').describe('only return users seen since this timestamp'),
        'includeInternal?': type('string').describe('include Grafana Labs internal users'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
