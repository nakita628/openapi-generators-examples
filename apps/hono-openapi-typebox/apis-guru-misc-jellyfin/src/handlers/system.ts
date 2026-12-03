import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
      operationId: 'GetLogEntries',
      responses: {
        '200': {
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
      toStandardSchemaV1(
        Type.Object({
          startIndex: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          minDate: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'Optional. The minimum date. Format = ISO.',
              }),
              Type.Null(),
            ]),
          ),
          hasUserId: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ServerConfigurationSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ServerConfigurationSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ServerConfigurationSchema)),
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
    validator('json', toStandardSchemaV1(ServerConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Configuration/MetadataOptions/Default',
    describeRoute({
      operationId: 'GetDefaultMetadataOptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MetadataOptionsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(MetadataOptionsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(MetadataOptionsSchema)),
            },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Configuration returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a named configuration.',
      tags: ['Configuration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ key: Type.String({ description: 'Configuration key.' }) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ key: Type.String({ description: 'Configuration key.' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Endpoint',
    describeRoute({
      operationId: 'GetEndpointInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndPointInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(EndPointInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(EndPointInfoSchema)),
            },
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
            'application/json': { schema: resolver(toStandardSchemaV1(SystemInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(SystemInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(SystemInfoSchema)),
            },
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
            'application/json': { schema: resolver(toStandardSchemaV1(PublicSystemInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(PublicSystemInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(PublicSystemInfoSchema)),
            },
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(LogFileSchema))) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(LogFileSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(LogFileSchema))),
            },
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ description: 'The name of the log file to get.' }) }),
      ),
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
    validator('json', toStandardSchemaV1(MediaEncoderPathDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/System/Ping',
    describeRoute({
      operationId: 'GetPingSystem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WakeOnLanInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(WakeOnLanInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(WakeOnLanInfoSchema))),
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
