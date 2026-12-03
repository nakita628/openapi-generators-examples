import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(ActivityLogEntryQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ActivityLogEntryQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ActivityLogEntryQueryResultSchema),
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
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minDate: z.iso.datetime({ offset: true }).exactOptional(),
        maxDate: z.iso.datetime({ offset: true }).exactOptional(),
        hasUserId: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        overview: z.string().exactOptional(),
        shortOverview: z.string().exactOptional(),
        type: z.string().exactOptional(),
        itemId: z.uuid().exactOptional(),
        username: z.string().exactOptional(),
        severity: LogLevelSchema.exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ActivityLogSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(ServerConfigurationSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ServerConfigurationSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ServerConfigurationSchema),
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
    validator(
      'json',
      ServerConfigurationSchema.meta({ description: 'Represents the server configuration.' }),
    ),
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
          content: { 'application/json': { schema: resolver(z.file()) } },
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
    validator('param', z.object({ key: z.string() })),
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
    validator('param', z.object({ key: z.string() })),
    validator('json', z.any()),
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
    validator(
      'json',
      BrandingOptionsDtoSchema.meta({
        description:
          'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
      }),
    ),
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
            'application/json': { schema: resolver(MetadataOptionsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(MetadataOptionsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(MetadataOptionsSchema) },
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
            'application/json': { schema: resolver(EndPointInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(EndPointInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(EndPointInfoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to get endpoint information.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
            'application/json': { schema: resolver(SystemInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(SystemInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(SystemInfoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to retrieve information.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
            'application/json': { schema: resolver(PublicSystemInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(PublicSystemInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(PublicSystemInfoSchema) },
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
            'application/json': { schema: resolver(SystemStorageDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(SystemStorageDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(SystemStorageDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to retrieve information.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
            'application/json': { schema: resolver(z.array(LogFileSchema)) },
            'application/json; profile="CamelCase"': { schema: resolver(z.array(LogFileSchema)) },
            'application/json; profile="PascalCase"': { schema: resolver(z.array(LogFileSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to get server logs.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
          content: { 'text/plain': { schema: resolver(z.file()) } },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User does not have permission to get log files.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '404': {
          description: 'Could not find a log file with the name.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
    validator('query', z.object({ name: z.string() })),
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
            'application/json': { schema: resolver(z.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(z.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(z.string()) },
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
            'application/json': { schema: resolver(z.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(z.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(z.string()) },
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
