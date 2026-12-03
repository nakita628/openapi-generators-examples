import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const instancesHandler = new Hono()
  .get(
    '/instances',
    describeRoute({
      operationId: 'getInstances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetInstances200ResponseSchema)),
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
      summary: 'Get a list of instances',
      tags: ['instances'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cluster: Type.Optional(Type.String()),
          clusterIdIn: Type.Optional(
            Type.Array(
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
          ),
          cursor: Type.Optional(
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
          direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          hosted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          id: Type.Optional(Type.String()),
          idIn: Type.Optional(Type.String()),
          idMin: Type.Optional(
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
          includeLabels: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includePromCurrentActiveSeries: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          labels: Type.Optional(Type.Array(Type.String())),
          name: Type.Optional(Type.String()),
          nameIn: Type.Optional(Type.String()),
          orderBy: Type.Optional(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('version'),
              Type.Literal('createdAt'),
              Type.Literal('runningVersion'),
              Type.Literal('billingActiveUsers'),
              Type.Literal('billingGrafanaActiveUsers'),
              Type.Literal('billingOnCallActiveUsers'),
              Type.Literal('currentActiveUsers'),
              Type.Literal('currentActiveAdminUsers'),
              Type.Literal('currentActiveEditorUsers'),
              Type.Literal('currentActiveViewerUsers'),
            ]),
          ),
          orgId: Type.Optional(Type.String()),
          orgIdIn: Type.Optional(Type.String()),
          orgSlug: Type.Optional(Type.String()),
          orgSlugIn: Type.Optional(Type.String()),
          page: Type.Optional(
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
          plan: Type.Optional(Type.String()),
          planIn: Type.Optional(Type.String()),
          planNot: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
          regionIn: Type.Optional(Type.Array(Type.String())),
          slug: Type.Optional(Type.String()),
          slugIn: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          updatedOrCreatedAtMin: Type.Optional(Type.String({ format: 'date-time' })),
          url: Type.Optional(Type.String()),
          version: Type.Optional(Type.String()),
          versionIn: Type.Optional(Type.Array(Type.String())),
          versionNot: Type.Optional(Type.String()),
          versionNotIn: Type.Optional(Type.Array(Type.String())),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiInstanceSchema)),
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
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorServiceUnavailableSchema)),
            },
          },
          description: 'Service is currently unavailable',
        },
      },
      summary: 'Create a new instance',
      tags: ['instances'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    validator('json', toStandardSchemaV1(PostInstancesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId',
    describeRoute({
      operationId: 'getInstance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiInstanceSchema)),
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
      summary: 'Gets an instance',
      tags: ['instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ instanceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          config: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiInstanceSchema)),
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
      summary: 'Updates an instance',
      tags: ['instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ instanceId: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    validator('json', toStandardSchemaV1(PostInstanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId',
    describeRoute({
      operationId: 'deleteInstance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiInstanceSchema)),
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
      summary: 'Deletes an instance',
      tags: ['instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ instanceId: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins',
    describeRoute({
      operationId: 'getInstancePlugins',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetInstancePlugins200ResponseSchema)),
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
      tags: ['instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ instanceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          orderBy: Type.Optional(
            Type.Union([
              Type.Literal('instanceId'),
              Type.Literal('pluginId'),
              Type.Literal('pluginSlug'),
              Type.Literal('pluginName'),
            ]),
          ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiInstancePluginSchema)),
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
      tags: ['instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ instanceId: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    validator('json', toStandardSchemaV1(PostInstancePluginsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    describeRoute({
      operationId: 'getInstancePlugin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiInstancePluginSchema)),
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
      tags: ['instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ instanceId: Type.String(), pluginSlugOrId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    describeRoute({
      operationId: 'postInstancePlugin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiInstancePluginSchema)),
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
      tags: ['instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ instanceId: Type.String(), pluginSlugOrId: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    validator('json', toStandardSchemaV1(PostInstancePluginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    describeRoute({
      operationId: 'deleteInstancePlugin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiInstancePluginSchema)),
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
      tags: ['instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ instanceId: Type.String(), pluginSlugOrId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          noRestart: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-request-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/readiness',
    describeRoute({
      operationId: 'getInstanceReadiness',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiInstanceReadinessSchema)),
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
      summary: "Gets an instance's readiness status",
      tags: ['instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ instanceId: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiInstanceConnectionsSchema)),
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
      summary:
        "Gets an instance's connectivity information (InfluxDB, OTEL, AWS private link, etc.)",
      tags: ['stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ instanceId: Type.String({ description: 'id or slug of the instance' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts',
    describeRoute({
      operationId: 'postInstanceServiceAccounts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceAccountDTOSchema)) },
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
      summary: 'Creates a service account on a Grafana instance',
      tags: ['instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ instanceId: Type.String({ description: 'id or slug of the instance' }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CreateServiceAccountBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/search',
    describeRoute({
      operationId: 'getInstanceServiceAccountsSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceAccountSearchResponseSchema)),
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
      summary: 'Search service accounts on a Grafana instance with paging',
      tags: ['instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ instanceId: Type.String({ description: 'id or slug of the instance' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          perpage: Type.Optional(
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
          page: Type.Optional(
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
          query: Type.Optional(
            Type.String({ description: 'filter by service account name or login' }),
          ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceAccountProfileDTOSchema)),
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
      summary: 'Gets a service account on a Grafana instance',
      tags: ['instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          instanceId: Type.String({ description: 'id or slug of the instance' }),
          serviceAccountId: Type.String({ description: 'id of the service account' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorPayloadSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Deletes a service account on a Grafana instance',
      tags: ['instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          instanceId: Type.String({ description: 'id or slug of the instance' }),
          serviceAccountId: Type.String({ description: 'id of the service account' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    describeRoute({
      operationId: 'getInstanceServiceAccountTokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TokenDTOSchema))),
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
      summary: "Get a service account's tokens on a Grafana instance",
      tags: ['instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          instanceId: Type.String({ description: 'id or slug of the instance' }),
          serviceAccountId: Type.String({ description: 'id of the service account' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    describeRoute({
      operationId: 'postInstanceServiceAccountTokens',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NewApiKeyResultSchema)) },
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
      summary: 'Creates a service account token on a Grafana instance',
      tags: ['instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          instanceId: Type.String({ description: 'id or slug of the instance' }),
          serviceAccountId: Type.String({ description: 'id of the service account' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CreateServiceAccountTokenBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens/:tokenId',
    describeRoute({
      operationId: 'deleteInstanceServiceAccountToken',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorPayloadSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Delete a service account token on a Grafana instance',
      tags: ['instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          instanceId: Type.String({ description: 'id or slug of the instance' }),
          serviceAccountId: Type.String({ description: 'id of the service account' }),
          tokenId: Type.String({ description: 'id of the service account token' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-request-id': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/users',
    describeRoute({
      operationId: 'getInstanceUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InstanceUsersResponseSchema)),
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
      summary: 'Gets instance active users',
      tags: ['instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ instanceId: Type.String({ description: 'id or slug of the instance' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Type.String({
              description:
                'only return users seen in the last month, ignored when activeSince is set',
            }),
          ),
          activeSince: Type.Optional(
            Type.String({ description: 'only return users seen since this timestamp' }),
          ),
          includeInternal: Type.Optional(
            Type.String({ description: 'include Grafana Labs internal users' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
