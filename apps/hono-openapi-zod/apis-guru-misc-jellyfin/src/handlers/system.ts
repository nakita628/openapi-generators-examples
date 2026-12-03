import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        minDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum date. Format = ISO.' })
          .exactOptional(),
        hasUserId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter log entries if it has user id, or not.' }),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'Configuration returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a named configuration.',
      tags: ['Configuration'],
    }),
    validator('param', z.object({ key: z.string().meta({ description: 'Configuration key.' }) })),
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
    validator('param', z.object({ key: z.string().meta({ description: 'Configuration key.' }) })),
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
            'application/json': { schema: resolver(z.array(LogFileSchema)) },
            'application/json; profile="CamelCase"': { schema: resolver(z.array(LogFileSchema)) },
            'application/json; profile="PascalCase"': { schema: resolver(z.array(LogFileSchema)) },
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
          content: { 'text/plain': { schema: resolver(z.file()) } },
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
      z.object({ name: z.string().meta({ description: 'The name of the log file to get.' }) }),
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
            'application/json': { schema: resolver(z.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(z.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(z.string()) },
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
            'application/json': { schema: resolver(z.string()) },
            'application/json; profile="CamelCase"': { schema: resolver(z.string()) },
            'application/json; profile="PascalCase"': { schema: resolver(z.string()) },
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
            'application/json': { schema: resolver(z.array(WakeOnLanInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(WakeOnLanInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(WakeOnLanInfoSchema)),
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
