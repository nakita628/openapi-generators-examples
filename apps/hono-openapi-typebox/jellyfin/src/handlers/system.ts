import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActivityLogEntryQueryResultSchema,
  ActivityLogSortBySchema,
  BrandingOptionsDtoSchema,
  EndPointInfoSchema,
  LogFileSchema,
  LogLevelSchema,
  MetadataOptionsSchema,
  ProblemDetailsSchema,
  PublicSystemInfoSchema,
  ServerConfigurationSchema,
  SortOrderSchema,
  SystemInfoSchema,
  SystemStorageDtoSchema,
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

export const systemHandler = new Hono()
  .get(
    '/System/ActivityLog/Entries',
    describeRoute({
      tags: ['System'],
      summary: 'Gets activity log entries.',
      operationId: 'GetLogEntries',
      responses: {
        '200': {
          description: 'Activity log returned.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ActivityLogEntryQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ActivityLogEntryQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ActivityLogEntryQueryResultSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startIndex: Type.Optional(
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
          limit: Type.Optional(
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
          minDate: Type.Optional(Type.String({ format: 'date-time' })),
          maxDate: Type.Optional(Type.String({ format: 'date-time' })),
          hasUserId: Type.Optional(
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
          overview: Type.Optional(Type.String()),
          shortOverview: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          itemId: Type.Optional(Type.String({ format: 'uuid' })),
          username: Type.Optional(Type.String()),
          severity: Type.Optional(LogLevelSchema),
          sortBy: Type.Optional(Type.Array(ActivityLogSortBySchema)),
          sortOrder: Type.Optional(Type.Array(SortOrderSchema)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Configuration',
    describeRoute({
      tags: ['System'],
      summary: 'Gets application configuration.',
      operationId: 'GetConfiguration',
      responses: {
        '200': {
          description: 'Application configuration returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerConfigurationSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ServerConfigurationSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ServerConfigurationSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Configuration',
    describeRoute({
      tags: ['System'],
      summary: 'Updates application configuration.',
      operationId: 'UpdateConfiguration',
      responses: {
        '204': { description: 'Configuration updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    }),
    validator('json', toStandardSchemaV1(ServerConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Configuration/:key',
    describeRoute({
      tags: ['System'],
      summary: 'Gets a named configuration.',
      operationId: 'GetNamedConfiguration',
      responses: {
        '200': {
          description: 'Configuration returned.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Configuration/:key',
    describeRoute({
      tags: ['System'],
      summary: 'Updates named configuration.',
      operationId: 'UpdateNamedConfiguration',
      responses: {
        '204': { description: 'Named configuration updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Any())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Configuration/Branding',
    describeRoute({
      tags: ['System'],
      summary: 'Updates branding configuration.',
      operationId: 'UpdateBrandingConfiguration',
      responses: {
        '204': { description: 'Branding configuration updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    }),
    validator('json', toStandardSchemaV1(BrandingOptionsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Configuration/MetadataOptions/Default',
    describeRoute({
      tags: ['System'],
      summary: 'Gets a default MetadataOptions object.',
      operationId: 'GetDefaultMetadataOptions',
      responses: {
        '200': {
          description: 'Metadata options returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MetadataOptionsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(MetadataOptionsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(MetadataOptionsSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Endpoint',
    describeRoute({
      tags: ['System'],
      summary: 'Gets information about the request endpoint.',
      operationId: 'GetEndpointInfo',
      responses: {
        '200': {
          description: 'Information retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndPointInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(EndPointInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(EndPointInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to get endpoint information.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Info',
    describeRoute({
      tags: ['System'],
      summary: 'Gets information about the server.',
      operationId: 'GetSystemInfo',
      responses: {
        '200': {
          description: 'Information retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SystemInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(SystemInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(SystemInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to retrieve information.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [
        { CustomAuthentication: ['FirstTimeSetupOrIgnoreParentalControl', 'DefaultAuthorization'] },
      ],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Info/Public',
    describeRoute({
      tags: ['System'],
      summary: 'Gets public information about the server.',
      operationId: 'GetPublicSystemInfo',
      responses: {
        '200': {
          description: 'Information retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PublicSystemInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(PublicSystemInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(PublicSystemInfoSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Info/Storage',
    describeRoute({
      tags: ['System'],
      summary: 'Gets information about the server.',
      operationId: 'GetSystemStorage',
      responses: {
        '200': {
          description: 'Information retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SystemStorageDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(SystemStorageDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(SystemStorageDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to retrieve information.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Logs',
    describeRoute({
      tags: ['System'],
      summary: 'Gets a list of available server log files.',
      operationId: 'GetServerLogs',
      responses: {
        '200': {
          description: 'Information retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(LogFileSchema))) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(LogFileSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(LogFileSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to get server logs.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Logs/Log',
    describeRoute({
      tags: ['System'],
      summary: 'Gets a log file.',
      operationId: 'GetLogFile',
      responses: {
        '200': {
          description: 'Log file retrieved.',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to get log files.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '404': {
          description: 'Could not find a log file with the name.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Ping',
    describeRoute({
      tags: ['System'],
      summary: 'Pings the system.',
      operationId: 'GetPingSystem',
      responses: {
        '200': {
          description: 'Information retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Ping',
    describeRoute({
      tags: ['System'],
      summary: 'Pings the system.',
      operationId: 'PostPingSystem',
      responses: {
        '200': {
          description: 'Information retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Restart',
    describeRoute({
      tags: ['System'],
      summary: 'Restarts the application.',
      operationId: 'RestartApplication',
      responses: {
        '204': { description: 'Server restarted.' },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to restart server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LocalAccessOrRequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Shutdown',
    describeRoute({
      tags: ['System'],
      summary: 'Shuts down the application.',
      operationId: 'ShutdownApplication',
      responses: {
        '204': { description: 'Server shut down.' },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to shutdown server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
