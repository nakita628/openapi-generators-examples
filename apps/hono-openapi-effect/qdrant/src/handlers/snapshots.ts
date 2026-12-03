import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorResponseSchema, SnapshotDescriptionSchema, UsageSchema } from '../components'

export const snapshotsHandler = new Hono()
  .get(
    '/snapshots',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'List of storage snapshots',
      description: 'Get list of snapshots of the whole storage',
      operationId: 'list_full_snapshots',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
                      Schema.withDecodingDefault(Effect.succeed(null)),
                    ),
                    time: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'Time spent to process this request',
                        jsonSchemaExamples: [0.002],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                    ),
                    result: Schema.optionalKey(Schema.Array(SnapshotDescriptionSchema)),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Create storage snapshot',
      description: 'Create new snapshot of the whole storage',
      operationId: 'create_full_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    time: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'Time spent to process this request',
                        jsonSchemaExamples: [0.002],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                    ),
                    result: Schema.optionalKey(SnapshotDescriptionSchema),
                  }),
                ),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    time: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'Time spent to process this request' }),
                    ),
                    status: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wait: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:snapshot_name',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Download storage snapshot',
      description: 'Download specified snapshot of the whole storage as a file',
      operationId: 'get_full_snapshot',
      responses: {
        '200': {
          description: 'Snapshot file',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/:snapshot_name',
    describeRoute({
      tags: ['Snapshots'],
      summary: 'Delete storage snapshot',
      description: 'Delete snapshot of the whole storage',
      operationId: 'delete_full_snapshot',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    time: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'Time spent to process this request',
                        jsonSchemaExamples: [0.002],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                    ),
                    result: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
            },
          },
        },
        '202': {
          description: 'operation is accepted',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    time: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'Time spent to process this request' }),
                    ),
                    status: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ snapshot_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wait: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
