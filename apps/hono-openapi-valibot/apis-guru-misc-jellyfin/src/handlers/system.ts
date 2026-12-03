import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ActivityLogEntryQueryResultSchema,
  EndPointInfoSchema,
  LogFileSchema,
  MediaEncoderPathDtoSchema,
  MetadataOptionsSchema,
  PublicSystemInfoSchema,
  ServerConfigurationSchema,
  SystemInfoSchema,
  WakeOnLanInfoSchema,
} from '../components'

export const systemHandler = new Hono()
  .get(
    '/System/ActivityLog/Entries',
    describeRoute({
      operationId: 'GetLogEntries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ActivityLogEntryQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ActivityLogEntryQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ActivityLogEntryQueryResultSchema),
            },
          },
          description: 'Activity log returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets activity log entries.',
      tags: ['ActivityLog'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          startIndex: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
          minDate: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The minimum date. Format = ISO.'),
          ),
          hasUserId: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter log entries if it has user id, or not.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Configuration',
    describeRoute({
      operationId: 'GetConfiguration',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ServerConfigurationSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ServerConfigurationSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ServerConfigurationSchema),
            },
          },
          description: 'Application configuration returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets application configuration.',
      tags: ['Configuration'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Configuration',
    describeRoute({
      operationId: 'UpdateConfiguration',
      responses: {
        '204': { description: 'Configuration updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates application configuration.',
      tags: ['Configuration'],
    }),
    validator('json', ServerConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Configuration/MetadataOptions/Default',
    describeRoute({
      operationId: 'GetDefaultMetadataOptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MetadataOptionsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(MetadataOptionsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(MetadataOptionsSchema) },
          },
          description: 'Metadata options returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a default MetadataOptions object.',
      tags: ['Configuration'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Configuration/:key',
    describeRoute({
      operationId: 'GetNamedConfiguration',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.file()) } },
          description: 'Configuration returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a named configuration.',
      tags: ['Configuration'],
    }),
    validator('param', v.object({ key: v.pipe(v.string(), v.description('Configuration key.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Configuration/:key',
    describeRoute({
      operationId: 'UpdateNamedConfiguration',
      responses: {
        '204': { description: 'Named configuration updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates named configuration.',
      tags: ['Configuration'],
    }),
    validator('param', v.object({ key: v.pipe(v.string(), v.description('Configuration key.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Endpoint',
    describeRoute({
      operationId: 'GetEndpointInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndPointInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(EndPointInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(EndPointInfoSchema) },
          },
          description: 'Information retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets information about the request endpoint.',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Info',
    describeRoute({
      operationId: 'GetSystemInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SystemInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(SystemInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(SystemInfoSchema) },
          },
          description: 'Information retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets information about the server.',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Info/Public',
    describeRoute({
      operationId: 'GetPublicSystemInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PublicSystemInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(PublicSystemInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(PublicSystemInfoSchema) },
          },
          description: 'Information retrieved.',
        },
      },
      summary: 'Gets public information about the server.',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Logs',
    describeRoute({
      operationId: 'GetServerLogs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(LogFileSchema)) },
            'application/json; profile="CamelCase"': { schema: resolver(v.array(LogFileSchema)) },
            'application/json; profile="PascalCase"': { schema: resolver(v.array(LogFileSchema)) },
          },
          description: 'Information retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a list of available server log files.',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Logs/Log',
    describeRoute({
      operationId: 'GetLogFile',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(v.file()) } },
          description: 'Log file retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a log file.',
      tags: ['System'],
    }),
    validator(
      'query',
      v.object({ name: v.pipe(v.string(), v.description('The name of the log file to get.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/MediaEncoder/Path',
    describeRoute({
      operationId: 'UpdateMediaEncoderPath',
      responses: {
        '204': { description: 'Media encoder path updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates the path to the media encoder.',
      tags: ['Configuration'],
    }),
    validator('json', MediaEncoderPathDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Ping',
    describeRoute({
      operationId: 'GetPingSystem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(v.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(v.string()) },
          },
          description: 'Information retrieved.',
        },
      },
      summary: 'Pings the system.',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Ping',
    describeRoute({
      operationId: 'PostPingSystem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(v.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(v.string()) },
          },
          description: 'Information retrieved.',
        },
      },
      summary: 'Pings the system.',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Restart',
    describeRoute({
      operationId: 'RestartApplication',
      responses: {
        '204': { description: 'Server restarted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Restarts the application.',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Shutdown',
    describeRoute({
      operationId: 'ShutdownApplication',
      responses: {
        '204': { description: 'Server shut down.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Shuts down the application.',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/WakeOnLanInfo',
    describeRoute({
      operationId: 'GetWakeOnLanInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(WakeOnLanInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(WakeOnLanInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(WakeOnLanInfoSchema)),
            },
          },
          description: 'Information retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets wake on lan information.',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
