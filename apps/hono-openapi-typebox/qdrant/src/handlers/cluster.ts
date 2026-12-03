import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorResponseSchema,
  ClusterStatusSchema,
  UsageSchema,
  DistributedTelemetryDataSchema,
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

export const clusterHandler = new Hono()
  .get(
    '/cluster',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Get cluster status info',
      description: 'Get information about the current state and composition of the cluster',
      operationId: 'cluster_status',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(ClusterStatusSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cluster/telemetry',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Collect cluster telemetry data',
      description:
        'Get telemetry data, from the point of view of the cluster. This includes peers info, collections info, shard transfers, and resharding status',
      operationId: 'cluster_telemetry',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(DistributedTelemetryDataSchema),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          details_level: Type.Optional(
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
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '60' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cluster/recover',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Tries to recover current peer Raft state.',
      operationId: 'recover_current_peer',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cluster/peer/:peer_id',
    describeRoute({
      tags: ['Distributed'],
      summary: 'Remove peer from the cluster',
      description:
        'Tries to remove peer from the cluster. Will return an error if peer has shards on it.',
      operationId: 'remove_peer',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    usage: Type.Optional(
                      Type.Union([UsageSchema, Type.Union([Type.Any(), Type.Null()])], {
                        default: null,
                      }),
                    ),
                    time: Type.Optional(
                      Type.Number({
                        description: 'Time spent to process this request',
                        examples: [0.002],
                      }),
                    ),
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    result: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          peer_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          force: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
