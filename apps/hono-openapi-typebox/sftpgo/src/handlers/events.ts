import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FsProvidersSchema,
  EventProtocolsSchema,
  LogEventTypeSchema,
  FsEventStatusSchema,
  FsEventActionSchema,
  ProviderEventActionSchema,
  ProviderEventObjectTypeSchema,
  FsEventSchema,
  ProviderEventSchema,
  LogEventSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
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

export const eventsHandler = new Hono()
  .get(
    '/events/fs',
    describeRoute({
      tags: ['events'],
      summary: 'Get filesystem events',
      description:
        'Returns an array with one or more filesystem events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      operationId: 'get_fs_events',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(FsEventSchema))) },
            'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_timestamp: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$', default: '0' }),
                  (value) => BigInt(value) <= 9223372036854775807n,
                  () => 'must be <= 9223372036854775807',
                ),
                (value) => BigInt(value) >= 0n,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          end_timestamp: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$', default: '0' }),
                  (value) => BigInt(value) <= 9223372036854775807n,
                  () => 'must be <= 9223372036854775807',
                ),
                (value) => BigInt(value) >= 0n,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          actions: Type.Optional(Type.Array(FsEventActionSchema)),
          username: Type.Optional(Type.String()),
          ip: Type.Optional(Type.String()),
          ssh_cmd: Type.Optional(Type.String()),
          fs_provider: Type.Optional(FsProvidersSchema),
          bucket: Type.Optional(Type.String()),
          endpoint: Type.Optional(Type.String()),
          protocols: Type.Optional(Type.Array(EventProtocolsSchema)),
          statuses: Type.Optional(Type.Array(FsEventStatusSchema)),
          instance_ids: Type.Optional(Type.Array(Type.String())),
          from_id: Type.Optional(Type.String()),
          role: Type.Optional(Type.String()),
          csv_export: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { examples: ['DESC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/provider',
    describeRoute({
      tags: ['events'],
      summary: 'Get provider events',
      description:
        'Returns an array with one or more provider events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      operationId: 'get_provider_events',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProviderEventSchema))),
            },
            'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_timestamp: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$', default: '0' }),
                  (value) => BigInt(value) <= 9223372036854775807n,
                  () => 'must be <= 9223372036854775807',
                ),
                (value) => BigInt(value) >= 0n,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          end_timestamp: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$', default: '0' }),
                  (value) => BigInt(value) <= 9223372036854775807n,
                  () => 'must be <= 9223372036854775807',
                ),
                (value) => BigInt(value) >= 0n,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          actions: Type.Optional(Type.Array(ProviderEventActionSchema)),
          username: Type.Optional(Type.String()),
          ip: Type.Optional(Type.String()),
          object_name: Type.Optional(Type.String()),
          object_types: Type.Optional(Type.Array(ProviderEventObjectTypeSchema)),
          instance_ids: Type.Optional(Type.Array(Type.String())),
          from_id: Type.Optional(Type.String()),
          role: Type.Optional(Type.String()),
          csv_export: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          omit_object_data: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { examples: ['DESC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/logs',
    describeRoute({
      tags: ['events'],
      summary: 'Get log events',
      description:
        'Returns an array with one or more log events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      operationId: 'get_log_events',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LogEventSchema))),
            },
            'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_timestamp: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$', default: '0' }),
                  (value) => BigInt(value) <= 9223372036854775807n,
                  () => 'must be <= 9223372036854775807',
                ),
                (value) => BigInt(value) >= 0n,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          end_timestamp: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$', default: '0' }),
                  (value) => BigInt(value) <= 9223372036854775807n,
                  () => 'must be <= 9223372036854775807',
                ),
                (value) => BigInt(value) >= 0n,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          events: Type.Optional(Type.Array(LogEventTypeSchema)),
          username: Type.Optional(Type.String()),
          ip: Type.Optional(Type.String()),
          protocols: Type.Optional(Type.Array(EventProtocolsSchema)),
          instance_ids: Type.Optional(Type.Array(Type.String())),
          from_id: Type.Optional(Type.String()),
          role: Type.Optional(Type.String()),
          csv_export: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { examples: ['DESC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
