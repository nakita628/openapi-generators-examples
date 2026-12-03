import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          startIndex: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          minDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          maxDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          hasUserId: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          name: v.string(),
          overview: v.string(),
          shortOverview: v.string(),
          type: v.string(),
          itemId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          username: v.string(),
          severity: LogLevelSchema,
          sortBy: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ActivityLogSortBySchema),
          ),
          sortOrder: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SortOrderSchema),
          ),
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
      v.pipe(ServerConfigurationSchema, v.description('Represents the server configuration.')),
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
          content: { 'application/json': { schema: resolver(v.file()) } },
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
    validator('param', v.object({ key: v.string() })),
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
    validator('param', v.object({ key: v.string() })),
    validator('json', v.any()),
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
      v.pipe(
        BrandingOptionsDtoSchema,
        v.description(
          'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
        ),
      ),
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
            'application/json': { schema: resolver(v.array(LogFileSchema)) },
            'application/json; profile="CamelCase"': { schema: resolver(v.array(LogFileSchema)) },
            'application/json; profile="PascalCase"': { schema: resolver(v.array(LogFileSchema)) },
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
          content: { 'text/plain': { schema: resolver(v.file()) } },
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
    validator('query', v.object({ name: v.string() })),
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
            'application/json': { schema: resolver(v.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(v.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(v.string()) },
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
            'application/json': { schema: resolver(v.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(v.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(v.string()) },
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
