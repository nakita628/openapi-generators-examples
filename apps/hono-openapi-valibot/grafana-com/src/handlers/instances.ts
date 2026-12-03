import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          cluster: v.string(),
          clusterIdIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          cursor: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          direction: v.picklist(['asc', 'desc']),
          hosted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          id: v.string(),
          idIn: v.string(),
          idMin: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          includeLabels: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includePromCurrentActiveSeries: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          labels: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          name: v.string(),
          nameIn: v.string(),
          orderBy: v.picklist([
            'id',
            'name',
            'version',
            'createdAt',
            'runningVersion',
            'billingActiveUsers',
            'billingGrafanaActiveUsers',
            'billingOnCallActiveUsers',
            'currentActiveUsers',
            'currentActiveAdminUsers',
            'currentActiveEditorUsers',
            'currentActiveViewerUsers',
          ]),
          orgId: v.string(),
          orgIdIn: v.string(),
          orgSlug: v.string(),
          orgSlugIn: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          plan: v.string(),
          planIn: v.string(),
          planNot: v.string(),
          region: v.string(),
          regionIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          slug: v.string(),
          slugIn: v.string(),
          status: v.string(),
          updatedOrCreatedAtMin: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          url: v.string(),
          version: v.string(),
          versionIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          versionNot: v.string(),
          versionNotIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('header', v.object({ 'x-request-id': v.string() })),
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
    validator('param', v.object({ instanceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          config: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ instanceId: v.string() })),
    validator('header', v.object({ 'x-request-id': v.string() })),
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
    validator('param', v.object({ instanceId: v.string() })),
    validator('header', v.object({ 'x-request-id': v.string() })),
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
    validator('param', v.object({ instanceId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          direction: v.picklist(['asc', 'desc']),
          orderBy: v.picklist(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']),
        }),
      ),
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
    validator('param', v.object({ instanceId: v.string() })),
    validator('header', v.object({ 'x-request-id': v.string() })),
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
    validator('param', v.object({ instanceId: v.string(), pluginSlugOrId: v.string() })),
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
    validator('param', v.object({ instanceId: v.string(), pluginSlugOrId: v.string() })),
    validator('header', v.object({ 'x-request-id': v.string() })),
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
    validator('param', v.object({ instanceId: v.string(), pluginSlugOrId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          noRestart: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('header', v.object({ 'x-request-id': v.string() })),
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
    validator('param', v.object({ instanceId: v.string() })),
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
    validator(
      'param',
      v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
    ),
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
    validator(
      'param',
      v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
    ),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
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
    validator(
      'param',
      v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          perpage: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('number of service accounts per page'),
          ),
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('page number to return'),
          ),
          query: v.pipe(v.string(), v.description('filter by service account name or login')),
        }),
      ),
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
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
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
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    describeRoute({
      operationId: 'getInstanceServiceAccountTokens',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TokenDTOSchema)) } },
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
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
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
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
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
      v.object({
        instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
        serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
        tokenId: v.pipe(v.string(), v.description('id of the service account token')),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-request-id': v.string() }))),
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
    validator(
      'param',
      v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          active: v.pipe(
            v.string(),
            v.description(
              'only return users seen in the last month, ignored when activeSince is set',
            ),
          ),
          activeSince: v.pipe(
            v.string(),
            v.description('only return users seen since this timestamp'),
          ),
          includeInternal: v.pipe(v.string(), v.description('include Grafana Labs internal users')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
