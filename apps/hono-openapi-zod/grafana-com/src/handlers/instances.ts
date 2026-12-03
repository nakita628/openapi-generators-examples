import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        cluster: z.string().exactOptional(),
        clusterIdIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        hosted: z.stringbool().exactOptional(),
        id: z.string().exactOptional(),
        idIn: z.string().exactOptional(),
        idMin: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        includeLabels: z.stringbool().exactOptional(),
        includePromCurrentActiveSeries: z.stringbool().exactOptional(),
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        nameIn: z.string().exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .exactOptional(),
        orgId: z.string().exactOptional(),
        orgIdIn: z.string().exactOptional(),
        orgSlug: z.string().exactOptional(),
        orgSlugIn: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        plan: z.string().exactOptional(),
        planIn: z.string().exactOptional(),
        planNot: z.string().exactOptional(),
        region: z.string().exactOptional(),
        regionIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        slug: z.string().exactOptional(),
        slugIn: z.string().exactOptional(),
        status: z.string().exactOptional(),
        updatedOrCreatedAtMin: z.iso.datetime({ offset: true }).exactOptional(),
        url: z.string().exactOptional(),
        version: z.string().exactOptional(),
        versionIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        versionNot: z.string().exactOptional(),
        versionNotIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator('header', z.object({ 'x-request-id': z.string() })),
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
    validator('param', z.object({ instanceId: z.string() })),
    validator('query', z.object({ config: z.stringbool().exactOptional() })),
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
    validator('param', z.object({ instanceId: z.string() })),
    validator('header', z.object({ 'x-request-id': z.string() })),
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
    validator('param', z.object({ instanceId: z.string() })),
    validator('header', z.object({ 'x-request-id': z.string() })),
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
    validator('param', z.object({ instanceId: z.string() })),
    validator(
      'query',
      z.object({
        direction: z.enum(['asc', 'desc']).exactOptional(),
        orderBy: z.enum(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']).exactOptional(),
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
    validator('param', z.object({ instanceId: z.string() })),
    validator('header', z.object({ 'x-request-id': z.string() })),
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
    validator('param', z.object({ instanceId: z.string(), pluginSlugOrId: z.string() })),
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
    validator('param', z.object({ instanceId: z.string(), pluginSlugOrId: z.string() })),
    validator('header', z.object({ 'x-request-id': z.string() })),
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
    validator('param', z.object({ instanceId: z.string(), pluginSlugOrId: z.string() })),
    validator('query', z.object({ noRestart: z.stringbool().exactOptional() })),
    validator('header', z.object({ 'x-request-id': z.string() })),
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
    validator('param', z.object({ instanceId: z.string() })),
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
      z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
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
      z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
    ),
    validator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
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
      z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
    ),
    validator(
      'query',
      z.object({
        perpage: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'number of service accounts per page' })
          .exactOptional(),
        page: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'page number to return' })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'filter by service account name or login' })
          .exactOptional(),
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
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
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
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    describeRoute({
      operationId: 'getInstanceServiceAccountTokens',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(TokenDTOSchema)) } },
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
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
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
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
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
      z.object({
        instanceId: z.string().meta({ description: 'id or slug of the instance' }),
        serviceAccountId: z.string().meta({ description: 'id of the service account' }),
        tokenId: z.string().meta({ description: 'id of the service account token' }),
      }),
    ),
    validator('header', z.object({ 'x-request-id': z.string().exactOptional() })),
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
      z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
    ),
    validator(
      'query',
      z.object({
        active: z
          .string()
          .meta({
            description:
              'only return users seen in the last month, ignored when activeSince is set',
          })
          .exactOptional(),
        activeSince: z
          .string()
          .meta({ description: 'only return users seen since this timestamp' })
          .exactOptional(),
        includeInternal: z
          .string()
          .meta({ description: 'include Grafana Labs internal users' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
